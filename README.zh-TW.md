<div align="center">
  <img src="./assets/logo.png" width="160" alt="貓夏AI書籤管理器圖示" />
  <h1>貓夏AI書籤管理器</h1>
  <p><strong>MxBookmark · 住在 Chrome 側邊欄裡的 AI 書籤管家</strong></p>
</div>

**語言：** [简体中文](./README.md) | [English](./README.en.md) | **繁體中文** | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Español](./README.es.md) | [Français](./README.fr.md) | [Deutsch](./README.de.md) | [Русский](./README.ru.md) | [Türkçe](./README.tr.md)

MxBookmark 是一款本地優先的 Chrome 側邊欄擴充功能。它可以用自然語言理解整理目標，先產生可審查的操作方案，再執行重新命名、移動與建立資料夾，並提供本機備份與一鍵復原。

## 主要功能

- **跨根目錄 AI 整理：** 同時支援書籤列、其他書籤與行動裝置書籤，可把內容整理到書籤列，也能保留在原本的根目錄。
- **先預覽再套用：** 可逐項檢查移動、重新命名、新資料夾與移除操作。
- **安全復原：** 跨根目錄移動會保留原始位置，可透過本機快照復原。
- **收件匣：** 為最近收藏產生精簡標題與目標資料夾，支援單筆與批次套用。
- **書籤醫生：** 檢查重複與相似連結、清除追蹤參數、偵測 404、驗證 HTTPS 升級及清理空資料夾。
- **洞察與匯出：** 提供健康評分、網域分布、資料夾統計與收藏時間分析，支援 CSV、JSON 匯出。
- **本機回收站：** 刪除的內容可復原，並依設定時間自動清除。
- **多語言：** 介面支援簡體中文、English、日本語、한국어、Español、Français、Deutsch、Русский、Türkçe。
- **自備 API 金鑰：** 支援 Google Gemini、OpenAI、Anthropic、xAI、Groq、DeepSeek；金鑰與書籤資料保存在本機。

## 建置與載入

```bash
pnpm install
pnpm run build
```

在 Chrome 開啟 chrome://extensions/，啟用「開發人員模式」，點選「載入未封裝項目」，選擇 .output/chrome-mv3。GitHub Release 的 Chrome ZIP 是已編譯的擴充功能套件，可供 Chrome 線上應用程式商店上傳或解壓後本機載入，並非原始碼。

## 使用範例

```text
將書籤列、其他書籤與行動裝置書籤依主題整理到書籤列的新資料夾。
```

```text
只整理行動裝置書籤，並繼續保留在行動裝置書籤中。
```

## 隱私

本擴充功能沒有帳號、後端、統計或遙測。API 金鑰、設定、回收站、待套用建議與復原快照只保存在瀏覽器本機。只有主動執行 AI 功能時，必要的書籤中繼資料才會送往你選擇的 AI 服務商。詳見 [PRIVACY.md](./PRIVACY.md) 與 [LICENSE](./LICENSE)。
