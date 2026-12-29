package app.bijiben.notebook;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.ImageDecoder;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.util.LinkedHashSet;
import java.util.Set;
import java.util.UUID;

/** 筆記存在 data.json，圖片各自一個檔案。全部在 App 的私有空間。 */
final class Store {
    static final String IMG = "[A-Za-z0-9_-]{1,64}\\.jpg";
    private static final Object LOCK = new Object();

    static File data(Context c) { return new File(c.getFilesDir(), "data.json"); }
    static File bak(Context c) { return new File(c.getFilesDir(), "data.bak.json"); }
    static File images(Context c) { return dir(new File(c.getFilesDir(), "img")); }
    static File thumbs(Context c) { return dir(new File(c.getCacheDir(), "thumb")); }
    static File dir(File f) { f.mkdirs(); return f; }

    static String read(File f) throws IOException {
        return new String(Files.readAllBytes(f.toPath()), StandardCharsets.UTF_8);
    }

    /** 先寫到暫存檔再換名，中途斷電也不會留下半份資料。 */
    static void save(Context c, String json) throws IOException {
        synchronized (LOCK) {
            File tmp = new File(c.getFilesDir(), "data.tmp"), cur = data(c);
            try (FileOutputStream o = new FileOutputStream(tmp)) {
                o.write(json.getBytes(StandardCharsets.UTF_8));
                o.getFD().sync();
            }
            Files.move(tmp.toPath(), cur.toPath(), StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);
        }
    }

    /** 讀出筆記。主檔壞掉就用上次開啟時的備份；壞檔會留著，不覆蓋。 */
    static JSONObject load(Context c) {
        synchronized (LOCK) {
            JSONObject r = new JSONObject();
            try {
                File cur = data(c), bak = bak(c);
                if (!cur.exists() && !bak.exists()) return r.put("state", "new");
                try {
                    JSONObject d = new JSONObject(read(cur));
                    d.getJSONObject("S").getJSONArray("notes");
                    Files.copy(cur.toPath(), bak.toPath(), StandardCopyOption.REPLACE_EXISTING);
                    return r.put("state", "ok").put("data", d);
                } catch (Exception e) {
                    if (cur.exists()) Files.move(cur.toPath(), new File(c.getFilesDir(), "data.bad-" + System.currentTimeMillis() + ".json").toPath());
                }
                try {
                    JSONObject d = new JSONObject(read(bak));
                    d.getJSONObject("S").getJSONArray("notes");
                    return r.put("state", "bak").put("data", d);
                } catch (Exception e) {
                    return r.put("state", "bad");
                }
            } catch (Exception e) {
                try { return new JSONObject().put("state", "bad"); } catch (Exception x) { return new JSONObject(); }
            }
        }
    }

    /** 筆記裡用到的圖片檔名（含最近刪除）。 */
    static Set<String> used(JSONObject s) {
        Set<String> out = new LinkedHashSet<>();
        JSONArray ns = s.optJSONArray("notes");
        for (int i = 0; ns != null && i < ns.length(); i++) {
            JSONObject n = ns.optJSONObject(i);
            JSONArray b = n == null ? null : n.optJSONArray("b");
            for (int j = 0; b != null && j < b.length(); j++) {
                JSONObject x = b.optJSONObject(j);
                JSONArray p = x == null ? null : x.optJSONArray("s");
                for (int k = 0; p != null && k < p.length(); k++) {
                    String name = p.optString(k);
                    if (name.matches(IMG)) out.add(name);
                }
            }
        }
        return out;
    }

    /** 清掉沒有筆記在用的圖片。一天內的先不動，避免刪到剛拍好還沒插入的。 */
    static void sweep(Context c, Set<String> used) {
        File[] fs = images(c).listFiles();
        long old = System.currentTimeMillis() - 86400000L;
        if (fs != null) for (File f : fs)
            if (!used.contains(f.getName()) && f.lastModified() < old) {
                f.delete();
                new File(thumbs(c), f.getName()).delete();
            }
    }

    /** 讀進照片：轉正、縮到長邊 2048，存成 JPEG。 */
    static String importImage(Context c, ImageDecoder.Source src) throws IOException {
        Bitmap b = ImageDecoder.decodeBitmap(src, (d, info, s) -> {
            d.setAllocator(ImageDecoder.ALLOCATOR_SOFTWARE);
            int w = info.getSize().getWidth(), h = info.getSize().getHeight();
            float k = Math.min(1f, 2048f / Math.max(w, h));
            d.setTargetSize(Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k)));
        });
        if (b.hasAlpha()) { // 透明底轉成白底，不然 JPEG 會變黑
            Bitmap w = Bitmap.createBitmap(b.getWidth(), b.getHeight(), Bitmap.Config.ARGB_8888);
            w.eraseColor(0xffffffff);
            new android.graphics.Canvas(w).drawBitmap(b, 0, 0, null);
            b.recycle();
            b = w;
        }
        String name = UUID.randomUUID() + ".jpg";
        File out = new File(images(c), name), tmp = new File(images(c), name + ".tmp");
        try (FileOutputStream o = new FileOutputStream(tmp)) {
            if (!b.compress(Bitmap.CompressFormat.JPEG, 86, o)) throw new IOException("compress");
            o.getFD().sync();
        } catch (IOException e) {
            tmp.delete();
            throw e;
        } finally {
            b.recycle();
        }
        if (!tmp.renameTo(out)) { tmp.delete(); throw new IOException("rename"); }
        return name;
    }

    static File thumb(Context c, String name) throws IOException {
        File t = new File(thumbs(c), name);
        if (t.exists()) return t;
        File src = new File(images(c), name);
        BitmapFactory.Options o = new BitmapFactory.Options();
        o.inJustDecodeBounds = true;
        BitmapFactory.decodeFile(src.getPath(), o);
        int s = 1;
        while (Math.min(o.outWidth, o.outHeight) / (s * 2) >= 240) s *= 2;
        o = new BitmapFactory.Options();
        o.inSampleSize = s;
        Bitmap b = BitmapFactory.decodeFile(src.getPath(), o);
        if (b == null) throw new IOException("decode");
        File tmp = File.createTempFile("thumb", null, thumbs(c));
        try (OutputStream out = new FileOutputStream(tmp)) { b.compress(Bitmap.CompressFormat.JPEG, 82, out); }
        b.recycle();
        tmp.renameTo(t);
        return t;
    }

    static void copy(InputStream in, OutputStream out, java.util.function.LongConsumer step) throws IOException {
        byte[] buf = new byte[65536];
        long n = 0;
        for (int r; (r = in.read(buf)) > 0; ) {
            out.write(buf, 0, r);
            n += r;
            if (step != null) step.accept(n);
        }
    }

    static void wipe(File d) {
        File[] fs = d.listFiles();
        if (fs != null) for (File f : fs) f.delete();
    }

    private Store() {}
}
