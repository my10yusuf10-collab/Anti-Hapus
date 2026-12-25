package id.wamr.ultra

import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import android.app.Notification
import org.json.JSONArray
import org.json.JSONObject

class NotificationArchiveService : NotificationListenerService() {
    override fun onNotificationPosted(sbn: StatusBarNotification) {
        val extras = sbn.notification?.extras ?: return
        val title = extras.getCharSequence(Notification.EXTRA_TITLE)?.toString()?.take(300) ?: ""
        val text = (extras.getCharSequence(Notification.EXTRA_BIG_TEXT)?.toString()
            ?: extras.getCharSequence(Notification.EXTRA_TEXT)?.toString()
            ?: extras.getCharSequence(Notification.EXTRA_SUB_TEXT)?.toString() ?: "").take(2000)
        if (title.isBlank() && text.isBlank()) return
        val prefs = getSharedPreferences("archive", MODE_PRIVATE)
        val old = try { JSONArray(prefs.getString("records", "[]")) } catch (_: Exception) { JSONArray() }
        val appName = try { packageManager.getApplicationLabel(packageManager.getApplicationInfo(sbn.packageName, 0)).toString() } catch (_: Exception) { sbn.packageName }
        val row = JSONObject().put("id", sbn.key).put("time", sbn.postTime).put("packageName", sbn.packageName)
            .put("appName", appName).put("title", title).put("text", text)
        val next = JSONArray()
        next.put(row)
        for (i in 0 until old.length()) {
            if (next.length() >= 2000) break
            val item = old.optJSONObject(i) ?: continue
            if (item.optString("id") != sbn.key) next.put(item)
        }
        prefs.edit().putString("records", next.toString()).apply()
    }
}
