# 筆記本（Android）

圖文筆記：多層資料夾、圖片插在文字中間、待辦提醒、手動備份還原。沒有網路權限，資料只存在手機。

## 下載安裝

[下載筆記本 1.0（APK，約 140 KB）](https://github.com/jason706/public/raw/HEAD/download/notebook-1.0.apk)

需要 Android 9 以上。用手機打開上面的連結，下載完點開檔案；如果手機詢問，請允許瀏覽器「安裝未知的應用程式」。

SHA-256：`f18105308e31414cf8148294c039c2ff1c67794f9e50b288a5377e3341a86e64`

## 程式碼

- `app/src/main/assets/`：畫面（HTML／JS／CSS，離線）
- `app/src/main/java/`：手機功能。`Store` 存檔與圖片、`Backup` 備份還原、`Reminders` 待辦通知、`MainActivity` 相機／相簿／檔案選擇
- `test/sim.js`：用假的手機端模擬操作，`node test/sim.js`

打包：

```
gradle assembleRelease -Psigning=/路徑/signing.properties
```

簽章金鑰不在 repo 裡。更新版一定要用同一把金鑰，否則手機會拒絕覆蓋安裝，每次發新版也要把 `versionCode` 加 1。
