<div align="center">
  <img src="./assets/logo.png" width="160" alt="MxBookmark logo" />
  <h1>MxBookmark</h1>
  <p><strong>The AI bookmark manager that lives in your Chrome side panel.</strong></p>
</div>

**Languages:** [简体中文](./README.md) | **English** | [繁體中文](./README.zh-TW.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Español](./README.es.md) | [Français](./README.fr.md) | [Deutsch](./README.de.md) | [Русский](./README.ru.md) | [Türkçe](./README.tr.md)

MxBookmark turns cluttered bookmarks into a clean, searchable library. Describe how you want them organized, review the proposed changes, and apply them safely with local backups and one-click undo.

## Features

- **Multi-root AI organization:** Works across Bookmarks Bar, Other Bookmarks, and Mobile Bookmarks. It can move bookmarks into Bookmarks Bar folders or organize them inside another root.
- **Preview before applying:** Review moves, renames, new folders, and removals item by item.
- **Safe undo:** Local snapshots restore renamed and moved bookmarks, including cross-root moves.
- **Inbox triage:** Generate clean titles and folder suggestions for recent bookmarks, then apply them individually or as a batch.
- **Bookmark Doctor:** Find duplicates and similar links, clean tracking parameters, detect 404 links, verify HTTPS upgrades, and sweep empty folders.
- **Insights and export:** View health scores, domain distribution, folder statistics, bookmark age, and export CSV or JSON.
- **Local recycle bin:** Restore deleted items or let them expire automatically.
- **Nine interface languages:** Simplified Chinese, English, Japanese, Korean, Spanish, French, German, Russian, and Turkish UI. Traditional Chinese README documentation is also available.
- **Bring your own key:** Supports Google Gemini, OpenAI, Anthropic, xAI, Groq, and DeepSeek. Keys and bookmark data stay local unless you start an AI request.

## Build and load

```bash
pnpm install
pnpm run build
```

1. Open chrome://extensions/.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select .output/chrome-mv3.
5. Open MxBookmark from the toolbar side panel.

The GitHub Release Chrome ZIP is the compiled extension package intended for Chrome Web Store upload or local unpacking. It is not source code. Firefox requires AMO signing for normal installation.

## AI examples

```text
Organize all bookmarks from Bookmarks Bar, Other Bookmarks, and Mobile Bookmarks into thematic folders on Bookmarks Bar.
```

```text
Organize only Mobile Bookmarks by topic and keep them under Mobile Bookmarks.
```

## Privacy

MxBookmark has no account system, backend service, analytics, or telemetry. API keys, settings, recycle-bin items, pending suggestions, and undo snapshots remain in local browser storage. Bookmark metadata is sent only to the AI provider you select when you start an AI feature. See [PRIVACY.md](./PRIVACY.md) and [LICENSE](./LICENSE).
