<div align="center">
  <img src="./assets/logo.png" width="160" alt="MxBookmark-Logo" />
  <h1>MxBookmark · KI-Lesezeichenmanager</h1>
  <p><strong>Der KI-Lesezeichenmanager für die Chrome-Seitenleiste.</strong></p>
</div>

**Sprachen:** [简体中文](./README.md) | [English](./README.en.md) | [繁體中文](./README.zh-TW.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Español](./README.es.md) | [Français](./README.fr.md) | **Deutsch** | [Русский](./README.ru.md) | [Türkçe](./README.tr.md)

MxBookmark ist eine Local-First-Erweiterung für die Chrome-Seitenleiste. Beschreiben Sie, wie Ihre Lesezeichen organisiert werden sollen, prüfen Sie den vorgeschlagenen Plan und wenden Sie ihn mit lokalen Sicherungen und Ein-Klick-Widerruf sicher an.

## Funktionen

- **KI-Organisation über alle Wurzelordner:** Unterstützt Lesezeichenleiste, Weitere Lesezeichen und Mobile Lesezeichen. Elemente können in die Lesezeichenleiste verschoben oder am ursprünglichen Ort organisiert werden.
- **Vorschau vor dem Anwenden:** Verschiebungen, Umbenennungen, neue Ordner und Entfernungen einzeln prüfen.
- **Sicheres Rückgängigmachen:** Auch Verschiebungen zwischen verschiedenen Wurzelordnern lassen sich zurücknehmen.
- **Posteingang:** Erstellt Titel- und Ordnerentwürfe für neue Lesezeichen und wendet sie einzeln oder gesammelt an.
- **Lesezeichen-Diagnose:** Doppelte und ähnliche Links, Tracking-Parameter, 404-Fehler, HTTPS-Upgrades und leere Ordner.
- **Analyse und Export:** Gesundheitswert, Domains, Ordnerstatistiken und Speicheralter mit CSV-/JSON-Export.
- **Lokaler Papierkorb:** Gelöschte Inhalte wiederherstellen oder nach Ablauf automatisch entfernen.
- **Neun Oberflächensprachen:** Vereinfachtes Chinesisch, English, 日本語, 한국어, Español, Français, Deutsch, Русский und Türkçe.
- **BYOK:** Google Gemini, OpenAI, Anthropic, xAI, Groq und DeepSeek. Schlüssel und Daten bleiben lokal.

## Bauen und laden

```bash
pnpm install
pnpm run build
```

Öffnen Sie chrome://extensions/, aktivieren Sie den **Entwicklermodus**, klicken Sie auf **Entpackte Erweiterung laden** und wählen Sie .output/chrome-mv3. Die Chrome-ZIP in den GitHub Releases ist die kompilierte Erweiterung für den Chrome Web Store oder lokales Laden und kein Quellcode.

## KI-Beispiele

```text
Organisiere alle Lesezeichen aus Lesezeichenleiste, Weitere Lesezeichen und Mobile Lesezeichen in Themenordnern auf der Lesezeichenleiste.
```

```text
Organisiere nur Mobile Lesezeichen nach Themen und behalte sie unter Mobile Lesezeichen.
```

## Datenschutz

Es gibt keine Konten, keinen eigenen Server, keine Analyse und keine Telemetrie. API-Schlüssel, Einstellungen, Papierkorb, ausstehende Vorschläge und Widerrufs-Snapshots bleiben im lokalen Browserspeicher. Metadaten werden nur beim Start einer KI-Funktion an den gewählten Anbieter gesendet. Siehe [PRIVACY.md](./PRIVACY.md) und [LICENSE](./LICENSE).
