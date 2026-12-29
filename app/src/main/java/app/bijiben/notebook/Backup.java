package app.bijiben.notebook;

import android.content.Context;
import android.database.Cursor;
import android.net.Uri;
import android.provider.DocumentsContract;
import android.provider.OpenableColumns;

import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Enumeration;
import java.util.Set;
import java.util.function.IntConsumer;
import java.util.zip.Deflater;
import java.util.zip.ZipEntry;
import java.util.zip.ZipFile;
import java.util.zip.ZipOutputStream;

/** 備份檔就是一般 zip：meta.json、data.json、img/*.jpg。 */
final class Backup {
    static final int VERSION = 1;
    static volatile boolean cancel;

    static final class Cancelled extends IOException {}
    static final class TooNew extends IOException {}

    private static void check() throws IOException { if (cancel) throw new Cancelled(); }

    static JSONObject write(Context c, Uri to, IntConsumer progress) throws Exception {
        cancel = false;
        File tmp = new File(c.getCacheDir(), "backup.zip");
        try {
            JSONObject s = new JSONObject(Store.read(Store.data(c))).getJSONObject("S");
            Set<String> used = Store.used(s);
            int done = 0, missing = 0;
            long now = System.currentTimeMillis();
            try (FileOutputStream f = new FileOutputStream(tmp); ZipOutputStream z = new ZipOutputStream(f)) {
                z.setLevel(Deflater.BEST_SPEED);
                put(z, "meta.json", new JSONObject().put("app", "notebook").put("v", VERSION).put("at", now).toString());
                put(z, "data.json", new JSONObject().put("S", s).toString());
                for (String n : used) {
                    check();
                    File img = new File(Store.images(c), n);
                    if (img.exists()) {
                        z.putNextEntry(new ZipEntry("img/" + n));
                        try (InputStream in = new FileInputStream(img)) { Store.copy(in, z, null); }
                        z.closeEntry();
                    } else missing++;
                    progress.accept(5 + 45 * ++done / used.size());
                }
            }
            try (ZipFile z = new ZipFile(tmp)) { // 寫好先自己讀一遍，確定還原得回來
                if (z.size() != 2 + used.size() - missing) throw new IOException("verify");
                byte[] buf = new byte[65536];
                for (Enumeration<? extends ZipEntry> e = z.entries(); e.hasMoreElements(); )
                    try (InputStream in = z.getInputStream(e.nextElement())) { while (in.read(buf) > 0) check(); }
            }
            long size = Math.max(1, tmp.length());
            try (InputStream in = new FileInputStream(tmp); OutputStream out = c.getContentResolver().openOutputStream(to, "wt")) {
                if (out == null) throw new IOException("open");
                byte[] buf = new byte[65536];
                long n = 0;
                for (int r; (r = in.read(buf)) > 0; ) {
                    check();
                    out.write(buf, 0, r);
                    n += r;
                    progress.accept((int) (50 + 49 * n / size));
                }
            }
            return new JSONObject().put("name", name(c, to)).put("to", place(to)).put("at", now).put("missing", missing);
        } catch (Exception e) {
            try { DocumentsContract.deleteDocument(c.getContentResolver(), to); } catch (Exception ignored) {}
            throw e;
        } finally {
            tmp.delete();
        }
    }

    private static void put(ZipOutputStream z, String name, String text) throws IOException {
        z.putNextEntry(new ZipEntry(name));
        z.write(text.getBytes(StandardCharsets.UTF_8));
        z.closeEntry();
    }

    static File staging(Context c) { return Store.dir(new File(c.getFilesDir(), "restore")); }

    /** 讀出備份內容放到暫存區，等使用者確認才真的搬進來。 */
    static JSONObject open(Context c, Uri from, IntConsumer progress) throws Exception {
        cancel = false;
        File tmp = new File(c.getCacheDir(), "restore.zip"), stage = staging(c);
        Store.wipe(stage);
        boolean ok = false;
        try {
            progress.accept(5);
            try (InputStream in = c.getContentResolver().openInputStream(from); OutputStream out = new FileOutputStream(tmp)) {
                if (in == null) throw new IOException("open");
                byte[] buf = new byte[65536];
                for (int r; (r = in.read(buf)) > 0; ) { check(); out.write(buf, 0, r); }
            }
            progress.accept(50);
            JSONObject r = new JSONObject();
            try (ZipFile z = new ZipFile(tmp)) {
                JSONObject meta = new JSONObject(text(z, "meta.json"));
                if (!"notebook".equals(meta.optString("app"))) throw new IOException("not ours");
                if (meta.getInt("v") > VERSION) throw new TooNew();
                JSONObject s = new JSONObject(text(z, "data.json")).getJSONObject("S");
                s.getJSONArray("notes");
                Set<String> used = Store.used(s);
                int done = 0, missing = 0;
                for (String n : used) {
                    check();
                    ZipEntry e = z.getEntry("img/" + n);
                    if (e == null) missing++;
                    else try (InputStream in = z.getInputStream(e); OutputStream out = new FileOutputStream(new File(stage, n))) { Store.copy(in, out, null); }
                    progress.accept(50 + 49 * ++done / used.size());
                }
                r.put("S", s).put("at", meta.optLong("at")).put("missing", missing);
            }
            ok = true;
            return r.put("name", name(c, from)).put("to", place(from));
        } finally {
            tmp.delete();
            if (!ok) Store.wipe(stage);
        }
    }

    private static String text(ZipFile z, String name) throws IOException {
        ZipEntry e = z.getEntry(name);
        if (e == null) throw new IOException("missing " + name);
        java.io.ByteArrayOutputStream o = new java.io.ByteArrayOutputStream();
        try (InputStream in = z.getInputStream(e)) { Store.copy(in, o, null); }
        return new String(o.toByteArray(), StandardCharsets.UTF_8);
    }

    static boolean commit(Context c) {
        File[] fs = staging(c).listFiles();
        boolean ok = true;
        if (fs != null) for (File f : fs) {
            File to = new File(Store.images(c), f.getName());
            if (to.exists()) f.delete();
            else ok &= f.renameTo(to);
        }
        return ok;
    }

    static String name(Context c, Uri u) {
        try (Cursor q = c.getContentResolver().query(u, new String[]{OpenableColumns.DISPLAY_NAME}, null, null, null)) {
            if (q != null && q.moveToFirst() && q.getString(0) != null) return q.getString(0);
        } catch (Exception ignored) {}
        return "筆記本備份";
    }

    static String place(Uri u) {
        String a = String.valueOf(u.getAuthority());
        if (a.startsWith("com.google.android.apps.docs")) return "Google 雲端硬碟";
        if (a.contains("onedrive") || a.contains("skydrive")) return "OneDrive";
        if (a.contains("dropbox")) return "Dropbox";
        if (a.startsWith("com.android.")) return "這支手機";
        return "你選的位置";
    }

    private Backup() {}
}
