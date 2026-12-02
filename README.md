# JobBoard HK 搵工易

一個類似 JobsDB 风格嘅香港搵工網站（示範項目）。純靜態網站，**唔需要後端、唔需要 build step**，可以直接放上 GitHub Pages。

> 注意：本項目與 JobsDB 無任何關係，不使用其商標或標誌；所有職位均為範例資料。

## 功能 Features

- 🔍 **即時搜尋**：關鍵字搜尋職位名稱、公司、描述
- 🗂️ **篩選**：行業分類、工作地區、工作類型（全職／兼職／合約）、最低月薪
- ↕️ **排序**：最新刊登、薪金高至低／低至高
- 🏷️ **行業快捷 Chips**：一鍵篩選 IT、銀行金融、行政、銷售、市場推廣、會計、工程、客戶服務
- 📄 **職位詳情**：點撃職位卡打開詳情彈窗（完整描述＋入職要求）
- 📝 **申請職位**：申請表格（姓名、電郵、電話、求職信），儲存至瀏覽器 `localStorage`，並顯示成功訊息（示範功能，不會傳送到任何伺服器）
- 🏢 **僱主刊登職位 Post a Job**：填表後新職位即時加入列表，並以 `localStorage` 持久保存
- ⭐ **儲存／收藏職位**：Bookmark 切換，持久保存，可只顯示已儲存職位
- 📱 **響應式設計**：手機、平板、桌面均可使用
- 🇭🇰 **雙語介面**：繁體中文（香港）為主，職位標題中英並列，18 份香港範例職位（月薪以 HKD 顯示，地區包括中環、尖沙咀、觀塘、調景嶺等）

## 本地運行 Run Locally

任選其一：

```bash
# 方法 1：直接開檔案
open index.html        # macOS
# 或雙擊 index.html

# 方法 2：本地伺服器（推薦）
python3 -m http.server 8000
# 然後開 http://localhost:8000
```

## 部署到 GitHub Pages Deploy to GitHub Pages

1. 在 GitHub 建立新 repository（例如 `job-board`），不要勾選自動產生 README。
2. 在本資料夾執行：

```bash
git remote add origin https://github.com/<你的用戶名>/job-board.git
git branch -M main
git push -u origin main
```

3. 在 GitHub repo 頁面：**Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**
4. 等 1–2 分鐘，網站會在 `https://<你的用戶名>.github.io/job-board/` 上線。

專案已包含 `.nojekyll` 檔案，確保 GitHub Pages 直接提供靜態檔案。

## 檔案結構

```
job-board/
├── index.html   # 頁面結構：導覽、搜尋、篩選、職位列表、刊登表格、詳情彈窗
├── styles.css   # 專業藍色主題、響應式排版
├── app.js       # 18 份範例職位 + 搜尋/篩選/排序/申請/刊登/收藏邏輯 (vanilla JS)
├── .nojekyll
└── README.md
```

## 資料說明

- 範例職位、申請記錄、僱主新刊登職位及收藏均只存在訪客本機瀏覽器的 `localStorage`（keys：`jb_applications`、`jb_custom_jobs`、`jb_saved`），清除瀏覽器資料即會重置。
