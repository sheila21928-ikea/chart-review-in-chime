# 病歷審查結果資料庫

115 年病歷審查結果網站，整合第二季（4–6 月）與第三季（7–9 月）A+ AI 病歷審查報告，提供醫教會報告、季度回看與後續教學改善使用。

## 使用方式

這是一個零建置依賴的靜態網站，直接開啟 `index.html` 即可瀏覽。季度資料集中在 `script.js` 的 `quarters` 物件，新增季度時沿用 `q2`／`q3` 格式即可。

## 發布到 GitHub Pages

1. 將整個資料夾上傳至 GitHub repository 的 `main` 分支。
2. 到 repository 的 **Settings → Pages**，將來源設為 **GitHub Actions**。
3. `.github/workflows/pages.yml` 會自動發布根目錄的 `index.html`。

網站內容來源：

- 115Q2病歷審查報告.pptx
- 115Q3病歷審查報告.pptx

製作：一般內科 黃琪雅醫師

特別感謝：教學部 林盟淦，資訊室：莊亞航、方義順、陳佳蓉組長
