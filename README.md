# 雲境香氛研究室

調香工作室網站：GitHub Pages（網頁）＋ Firebase（Google 登入與雲端資料庫）。

| 網址 | 給誰用 |
|---|---|
| `https://<你的帳號>.github.io/<repo 名稱>/` | 客人：線上填香水委託單（放到 IG 個人簡介） |
| `https://<你的帳號>.github.io/<repo 名稱>/studio.html` | 你和女友：工作室（香材、配方、熟成、委託、行事曆），用 Google 帳號登入 |

## 檔案說明

- `index.html`：客人填單頁。送出後直接存進 Firebase，工作室的「委託單」會出現「網站新單」。
- `studio.html`：工作室。
- `firebase-config.js`：**要改**，貼上你的 Firebase 專案設定。
- `firestore.rules`：**要改**，填上能登入工作室的 Google 帳號，再貼到 Firebase。
- `manifest.json`、`icon-*.png`：手機「加入主畫面」時的名稱和圖示。

---

## 第一次設定（約 15 分鐘）

### 1. 建立 Firebase 專案

1. 打開 <https://console.firebase.google.com>，用你的 Google 帳號登入，按「建立專案」。
2. 專案名稱隨意（例如 `yunjing-perfume`），Google Analytics 可以關掉，按建立。
3. 進入專案後，在首頁按 **`</>`（網頁）** 圖示新增應用程式，暱稱隨意，**不用**勾選 Firebase Hosting。
4. 畫面會出現一段 `const firebaseConfig = { ... }`。把大括號裡的內容複製下來，取代 `firebase-config.js` 裡對應的部分。

### 2. 開啟 Google 登入

1. 左側選單：**建構 → Authentication → 開始使用**。
2. 「登入方式」分頁：選 **Google** → 啟用 → 選擇支援電子郵件 → 儲存。
3. 「設定」分頁 → **授權網域** → 新增網域，填入 `<你的帳號>.github.io`（例如 `catboss1995.github.io`）。

### 3. 建立資料庫並貼上安全規則

1. 左側選單：**建構 → Firestore Database → 建立資料庫**。
2. 位置建議選 `asia-east1（台灣）`，模式選「**正式版模式**」。
3. 打開 `firestore.rules`，把 `your.email@gmail.com`、`her.email@gmail.com` 換成你和女友登入用的 Google 帳號（全部小寫）。
4. 到 Firestore 的「**規則**」分頁，整段貼上，按「**發布**」。

> 規則的效果：只有清單上的帳號能讀寫工作室資料；客人只能「新增」委託單，看不到任何人的資料。
> 想驗證可以用「規則」分頁裡的「**規則測試區**」模擬：未登入讀取 `orders/test` 應該被拒絕。

### 4. 放到 GitHub Pages

1. 在 GitHub 建立新的 repo（例如 `yunjing-perfume`），**Public**。
2. 進到 repo → **Add file → Upload files**，把這個資料夾裡的檔案全部拖進去 → Commit。
3. repo 的 **Settings → Pages**：Source 選 `Deploy from a branch`，Branch 選 `main`、資料夾 `/(root)` → Save。
4. 等 1～2 分鐘，網址就會出現在同一頁上方。

### 5. 開始使用

1. 打開 `studio.html`，用 Google 登入。
2. 到「香材庫」按「載入 12 種常見香材」，或自己新增。
3. 按右上角「設定」填工作室名稱。
4. 把首頁網址放到 IG 個人簡介，客人就能直接填單。
5. 手機上用 Safari / Chrome 打開 `studio.html` →「分享 → 加入主畫面」，就會像 App 一樣有圖示。

---

## 之後怎麼改版

- 改版面或加功能時，只要換掉 GitHub 上的 `studio.html` / `index.html`，GitHub Pages 會在一兩分鐘內自動更新。
- 資料存在 Firebase，跟網頁檔案是分開的，換檔案不會影響資料。
- 要新增可以登入的人：改 `firestore.rules` 的 email 清單，再到 Firebase 重新發布。
- 建議每個月到工作室「設定 → 下載備份檔」存一份備份。

## 費用

Firebase 免費方案（Spark）每天可以讀取 5 萬次、寫入 2 萬次，一間個人工作室的用量遠低於這個額度。不升級付費方案就不會被收費。GitHub Pages 免費。
