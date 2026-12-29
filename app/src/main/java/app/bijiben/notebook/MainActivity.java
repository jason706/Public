package app.bijiben.notebook;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.DatePickerDialog;
import android.app.NotificationManager;
import android.app.TimePickerDialog;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.ImageDecoder;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.MediaStore;
import android.provider.Settings;
import android.text.format.DateFormat;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.core.content.FileProvider;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

public final class MainActivity extends Activity {
    private static final String ORIGIN = "https://notebook.localhost/";
    private static final int PICK = 1, CAMERA = 2, BACKUP = 3, RESTORE = 4, NOTIFY = 5;
    // 存檔用同一條執行緒，確保先後順序；圖片與備份另外一條，不擋存檔
    private static final ExecutorService DISK = Executors.newSingleThreadExecutor(), WORK = Executors.newSingleThreadExecutor();

    private WebView web;
    private boolean ready;
    private final List<String> queue = new ArrayList<>();
    private String photo;

    @SuppressLint("SetJavaScriptEnabled")
    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        if (state != null) photo = state.getString("photo");
        Reminders.channel(this);
        web = new WebView(this);
        web.setBackgroundColor(Color.WHITE);
        web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setAllowFileAccess(false);
        web.getSettings().setAllowContentAccess(false);
        zoom(getResources().getConfiguration());
        web.addJavascriptInterface(new Bridge(), "Native");
        web.setWebViewClient(new Client());
        setContentView(web);
        web.loadUrl(ORIGIN + "index.html");
        if (state == null) opened(getIntent());
    }

    /** 跟著系統字級，但最多放大到 1.3 倍，避免按鈕擠掉。 */
    private void zoom(Configuration c) { web.getSettings().setTextZoom(Math.round(100 * Math.min(1.3f, c.fontScale))); }

    @Override public void onConfigurationChanged(Configuration c) { super.onConfigurationChanged(c); zoom(c); }

    @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); opened(i); }

    private void opened(Intent i) {
        String id = i == null ? null : i.getStringExtra("note");
        if (id == null || (i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0) return;
        send("open", obj("id", id));
    }

    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); b.putString("photo", photo); }

    @Override protected void onStop() {
        super.onStop();
        if (ready) web.evaluateJavascript("__flush()", null);
    }

    @Override protected void onResume() {
        super.onResume();
        if (ready) send("resume", new JSONObject());
    }

    @Override protected void onDestroy() {
        ready = false;
        web.destroy();
        super.onDestroy();
    }

    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() {
        if (!ready) { super.onBackPressed(); return; }
        web.evaluateJavascript("__back()", r -> { if (!"true".equals(r)) moveTaskToBack(true); });
    }

    /* ---- 傳給網頁 ---- */
    private static JSONObject obj(Object... kv) {
        JSONObject o = new JSONObject();
        try { for (int i = 0; i < kv.length; i += 2) o.put((String) kv[i], kv[i + 1]); } catch (Exception ignored) {}
        return o;
    }

    private void send(String type, JSONObject o) {
        runOnUiThread(() -> {
            if (isDestroyed()) return;
            String js = "__native(" + JSONObject.quote(type) + "," + o.toString().replace("\u2028", "\\u2028").replace("\u2029", "\\u2029") + ")";
            if (ready) web.evaluateJavascript(js, null); else queue.add(js);
        });
    }

    private void start(Intent i, int code) {
        runOnUiThread(() -> {
            try { startActivityForResult(i, code); }
            catch (ActivityNotFoundException | SecurityException e) { send("say", obj("m", "這支手機沒有可以用的 App 來做這件事")); }
        });
    }

    /* ---- 其他畫面回來的結果 ---- */
    @Override protected void onActivityResult(int code, int result, Intent d) {
        super.onActivityResult(code, result, d);
        if (code == CAMERA) {
            File f = photo == null ? null : new File(photo);
            photo = null;
            if (f == null) return;
            if (result != RESULT_OK || f.length() == 0) { f.delete(); return; }
            WORK.execute(() -> { images(List.of(ImageDecoder.createSource(f))); f.delete(); });
            return;
        }
        if (result != RESULT_OK || d == null) return;
        if (code == PICK) {
            List<ImageDecoder.Source> s = new ArrayList<>();
            ClipData c = d.getClipData();
            if (c != null) for (int i = 0; i < c.getItemCount(); i++) s.add(ImageDecoder.createSource(getContentResolver(), c.getItemAt(i).getUri()));
            else if (d.getData() != null) s.add(ImageDecoder.createSource(getContentResolver(), d.getData()));
            if (!s.isEmpty()) WORK.execute(() -> images(s));
        } else if (code == BACKUP && d.getData() != null) job("backup", d.getData());
        else if (code == RESTORE && d.getData() != null) job("restore", d.getData());
    }

    private void images(List<ImageDecoder.Source> s) {
        if (s.size() > 2) send("say", obj("m", "正在加入 " + s.size() + " 張圖片…"));
        JSONArray ok = new JSONArray();
        int bad = 0;
        for (ImageDecoder.Source x : s)
            try { ok.put(Store.importImage(getApplicationContext(), x)); }
            catch (Exception | OutOfMemoryError e) { bad++; }
        send("images", obj("files", ok, "failed", bad));
    }

    private void job(String type, Uri u) {
        send(type, obj("s", "start"));
        WORK.execute(() -> {
            int[] last = {-1};
            java.util.function.IntConsumer p = n -> { if (n != last[0]) { last[0] = n; send(type, obj("s", "p", "p", n)); } };
            try {
                DISK.submit(() -> {}).get(30, TimeUnit.SECONDS); // 等最後一次存檔寫完
                JSONObject r = type.equals("backup") ? Backup.write(getApplicationContext(), u, p) : Backup.open(getApplicationContext(), u, p);
                send(type, r.put("s", "done"));
            } catch (Backup.Cancelled e) {
                send(type, obj("s", "cancel"));
            } catch (Backup.TooNew e) {
                send(type, obj("s", "fail", "m", "這份備份來自較新的版本，請先更新 App"));
            } catch (Exception e) {
                android.util.Log.e("notebook", type, e);
                send(type, obj("s", "fail"));
            }
        });
    }

    @Override public void onRequestPermissionsResult(int code, String[] p, int[] r) {
        if (code == NOTIFY) send("notify", obj("ok", notifyOn()));
    }

    private boolean notifyOn() {
        NotificationManager m = getSystemService(NotificationManager.class);
        return m.areNotificationsEnabled() && (m.getNotificationChannel(Reminders.CHANNEL) == null
                || m.getNotificationChannel(Reminders.CHANNEL).getImportance() != NotificationManager.IMPORTANCE_NONE);
    }

    /* ---- 給網頁呼叫 ---- */
    @SuppressWarnings("unused")
    private final class Bridge {
        @JavascriptInterface public String load() { return Store.load(getApplicationContext()).toString(); }

        @JavascriptInterface public void ready() {
            runOnUiThread(() -> {
                ready = true;
                for (String s : queue) web.evaluateJavascript(s, null);
                queue.clear();
            });
        }

        @JavascriptInterface public void save(String json, int seq) {
            DISK.execute(() -> {
                boolean ok = true;
                try { Store.save(getApplicationContext(), json); }
                catch (Exception e) { ok = false; android.util.Log.e("notebook", "save", e); }
                send("saved", obj("ok", ok, "seq", seq));
                if (ok) Reminders.sync(getApplicationContext());
            });
        }

        @JavascriptInterface public void sweep() {
            WORK.execute(() -> {
                try { Store.sweep(getApplicationContext(), Store.used(new JSONObject(Store.read(Store.data(getApplicationContext()))).getJSONObject("S"))); }
                catch (Exception ignored) {} // 讀不到就不刪
            });
        }

        @JavascriptInterface public void pick() {
            Intent i;
            if (Build.VERSION.SDK_INT >= 33) i = new Intent(MediaStore.ACTION_PICK_IMAGES).setType("image/*")
                    .putExtra(MediaStore.EXTRA_PICK_IMAGES_MAX, Math.min(50, MediaStore.getPickImagesMaxLimit()));
            else i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*").putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
            start(i, PICK);
        }

        @JavascriptInterface public void camera() {
            runOnUiThread(() -> {
                File f = new File(Store.dir(new File(getCacheDir(), "cam")), System.currentTimeMillis() + ".jpg");
                photo = f.getPath();
                Uri u = FileProvider.getUriForFile(MainActivity.this, "app.bijiben.notebook.files", f);
                Intent i = new Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT, u)
                        .addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
                i.setClipData(ClipData.newRawUri("", u));
                start(i, CAMERA);
            });
        }

        @JavascriptInterface public void backup(String name) {
            start(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/zip").putExtra(Intent.EXTRA_TITLE, name), BACKUP);
        }

        @JavascriptInterface public void restore() {
            start(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), RESTORE);
        }

        @JavascriptInterface public boolean commitRestore() { return Backup.commit(getApplicationContext()); }

        @JavascriptInterface public void cancel() { Backup.cancel = true; }

        @JavascriptInterface public void copy(String s) {
            runOnUiThread(() -> getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("筆記", s)));
        }

        @JavascriptInterface public void buzz() {
            runOnUiThread(() -> web.performHapticFeedback(android.view.HapticFeedbackConstants.LONG_PRESS));
        }

        @JavascriptInterface public boolean notifyOn() { return MainActivity.this.notifyOn(); }

        @JavascriptInterface public void askNotify() {
            runOnUiThread(() -> {
                boolean granted = Build.VERSION.SDK_INT < 33 || checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
                if (granted) send("notify", obj("ok", MainActivity.this.notifyOn()));
                else requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, NOTIFY);
            });
        }

        @JavascriptInterface public void notifySettings() {
            runOnUiThread(() -> startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName())));
        }

        @JavascriptInterface public void pickTime(String from) {
            runOnUiThread(() -> {
                Calendar c = Calendar.getInstance();
                c.setTimeInMillis(Long.parseLong(from));
                DatePickerDialog d = new DatePickerDialog(MainActivity.this, (v, y, m, day) ->
                        new TimePickerDialog(MainActivity.this, (t, h, min) -> {
                            c.set(y, m, day, h, min, 0);
                            c.set(Calendar.MILLISECOND, 0);
                            send("time", obj("t", c.getTimeInMillis()));
                        }, c.get(Calendar.HOUR_OF_DAY), c.get(Calendar.MINUTE), DateFormat.is24HourFormat(MainActivity.this)).show(),
                        c.get(Calendar.YEAR), c.get(Calendar.MONTH), c.get(Calendar.DAY_OF_MONTH));
                d.getDatePicker().setMinDate(System.currentTimeMillis() - 1000);
                d.show();
            });
        }
    }

    /* ---- 網頁與圖片都從手機裡讀，不連外 ---- */
    private final class Client extends WebViewClient {
        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return true; }

        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            String u = r.getUrl().toString(), p = u.startsWith(ORIGIN) ? u.substring(ORIGIN.length()) : "";
            try {
                if (p.matches("index\\.html|app\\.(js|css)"))
                    return res(p.endsWith("js") ? "text/javascript" : p.endsWith("css") ? "text/css" : "text/html", getAssets().open(p), "no-store");
                if (p.matches("img/" + Store.IMG)) return res("image/jpeg", new FileInputStream(new File(Store.images(getApplicationContext()), p.substring(4))), "max-age=31536000");
                if (p.matches("thumb/" + Store.IMG)) return res("image/jpeg", new FileInputStream(Store.thumb(getApplicationContext(), p.substring(6))), "max-age=31536000");
            } catch (Exception ignored) {}
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", Map.of(), new ByteArrayInputStream(new byte[0]));
        }

        private WebResourceResponse res(String type, InputStream in, String cache) {
            return new WebResourceResponse(type, type.startsWith("image") ? null : "utf-8", 200, "OK", Map.of("Cache-Control", cache), in);
        }

        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }
    }
}
