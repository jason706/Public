package app.bijiben.notebook;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONObject;

/**
 * 待辦提醒。只排「下一個」鬧鐘，內容直接看已存檔的筆記，
 * 所以改時間、打勾、刪除都不用另外取消。關機錯過的，開機後補發。
 */
public final class Reminders extends BroadcastReceiver {
    static final String CHANNEL = "todo";

    @Override public void onReceive(Context c, Intent i) {
        PendingResult p = goAsync();
        new Thread(() -> {
            try { sync(c.getApplicationContext()); } finally { p.finish(); }
        }).start();
    }

    static synchronized void sync(Context c) {
        try {
            SharedPreferences sp = c.getSharedPreferences("reminders", Context.MODE_PRIVATE);
            long now = System.currentTimeMillis(), last = Math.min(now, sp.getLong("last", now)), next = Long.MAX_VALUE;
            if (Store.data(c).exists()) {
                JSONArray ns = new JSONObject(Store.read(Store.data(c))).getJSONObject("S").getJSONArray("notes");
                for (int i = 0; i < ns.length(); i++) {
                    JSONObject n = ns.getJSONObject(i);
                    if (n.optLong("del") > 0) continue;
                    JSONArray b = n.optJSONArray("b");
                    for (int j = 0; b != null && j < b.length(); j++) {
                        JSONObject x = b.getJSONObject(j);
                        long r = x.optLong("r");
                        if (r <= 0 || x.optBoolean("d")) continue;
                        if (r > now) next = Math.min(next, r);
                        else if (r > last) show(c, n.optString("id"), n.optString("t"), x.optString("x"), r);
                    }
                }
            }
            sp.edit().putLong("last", now).commit();
            AlarmManager am = c.getSystemService(AlarmManager.class);
            PendingIntent pi = PendingIntent.getBroadcast(c, 0, new Intent(c, Reminders.class), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
            if (next == Long.MAX_VALUE) am.cancel(pi);
            else if (Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms()) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next, pi);
            else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next, pi);
        } catch (Exception e) {
            android.util.Log.e("notebook", "reminders", e);
        }
    }

    static void channel(Context c) {
        NotificationChannel ch = new NotificationChannel(CHANNEL, "待辦提醒", NotificationManager.IMPORTANCE_HIGH);
        c.getSystemService(NotificationManager.class).createNotificationChannel(ch);
    }

    private static void show(Context c, String id, String note, String todo, long when) {
        channel(c);
        Intent open = new Intent(c, MainActivity.class).putExtra("note", id)
                .setData(Uri.parse("note:" + Uri.encode(id)))
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        Notification n = new Notification.Builder(c, CHANNEL)
                .setSmallIcon(R.drawable.ic_note)
                .setColor(0xff1b1c20)
                .setContentTitle(todo.isEmpty() ? "待辦提醒" : todo)
                .setContentText(note.isEmpty() ? "筆記本" : note)
                .setWhen(when).setShowWhen(true).setAutoCancel(true)
                .setCategory(Notification.CATEGORY_REMINDER)
                .setContentIntent(PendingIntent.getActivity(c, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT))
                .build();
        c.getSystemService(NotificationManager.class).notify(id + "/" + todo + "/" + when, 1, n);
    }
}
