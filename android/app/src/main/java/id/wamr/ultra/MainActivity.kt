package id.wamr.ultra

import android.app.Activity
import android.os.Bundle
import android.content.Intent
import android.provider.Settings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.webkit.JavascriptInterface
import org.json.JSONArray

class MainActivity : Activity() {
    private lateinit var web: WebView
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        web = WebView(this)
        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true
        web.webViewClient = WebViewClient()
        web.addJavascriptInterface(Bridge(), "WamrBridge")
        setContentView(web)
        web.loadUrl("file:///android_asset/index.html")
    }
    inner class Bridge {
        @JavascriptInterface fun getRecords(): String =
            getSharedPreferences("archive", MODE_PRIVATE).getString("records", "[]") ?: "[]"
        @JavascriptInterface fun replaceRecords(data: String) {
            val arr = try { JSONArray(data) } catch (_: Exception) { JSONArray() }
            getSharedPreferences("archive", MODE_PRIVATE).edit().putString("records", arr.toString()).apply()
        }
        @JavascriptInterface fun openNotificationSettings() {
            runOnUiThread { startActivity(Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS)) }
        }
        @JavascriptInterface fun setRefreshCallback(callback: String) { }
    }
    override fun onResume() { super.onResume(); if (::web.isInitialized) web.evaluateJavascript("render()", null) }
}
