<div align="center">
  <img src="./assets/logo.png" width="160" alt="Logo MxBookmark" />
  <h1>MxBookmark · Gestionnaire de favoris IA</h1>
  <p><strong>Le gestionnaire de favoris IA intégré au panneau latéral de Chrome.</strong></p>
</div>

**Langues :** [简体中文](./README.md) | [English](./README.en.md) | [繁體中文](./README.zh-TW.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Español](./README.es.md) | **Français** | [Deutsch](./README.de.md) | [Русский](./README.ru.md) | [Türkçe](./README.tr.md)

MxBookmark est une extension Chrome local-first conçue pour le panneau latéral. Décrivez l'organisation souhaitée, vérifiez les modifications proposées, puis appliquez-les avec des sauvegardes locales et une annulation en un clic.

## Fonctionnalités

- **Organisation IA multiracines :** Barre de favoris, Autres favoris et Favoris mobiles sont pris en charge, avec déplacement vers la barre de favoris ou réorganisation dans le dossier d'origine.
- **Aperçu avant application :** Vérifiez les déplacements, renommages, nouveaux dossiers et suppressions.
- **Annulation sûre :** Les déplacements entre racines peuvent revenir dans leur dossier d'origine.
- **Boîte de réception :** Propose des titres et dossiers pour les favoris récents, avec application individuelle ou groupée.
- **Diagnostic des favoris :** Doublons, liens similaires, paramètres de suivi, erreurs 404, mise à niveau HTTPS et dossiers vides.
- **Analyse et export :** Score de santé, domaines, statistiques des dossiers et ancienneté, avec export CSV/JSON.
- **Corbeille locale :** Restaurez les éléments supprimés ou laissez-les expirer automatiquement.
- **Neuf langues d'interface :** chinois simplifié, English, 日本語, 한국어, Español, Français, Deutsch, Русский et Türkçe.
- **BYOK :** Google Gemini, OpenAI, Anthropic, xAI, Groq et DeepSeek. Les clés et données restent localement.

## Compiler et charger

```bash
pnpm install
pnpm run build
```

Ouvrez chrome://extensions/, activez le **mode développeur**, cliquez sur **Charger l'extension non empaquetée**, puis choisissez .output/chrome-mv3. Le ZIP Chrome de GitHub Releases est l'extension compilée destinée à Chrome Web Store ou à un chargement local ; ce n'est pas le code source.

## Exemples IA

```text
Organise tous les favoris de la barre, des autres favoris et des favoris mobiles dans des dossiers thématiques sur la barre de favoris.
```

```text
Organise uniquement les favoris mobiles par thème et conserve-les dans Favoris mobiles.
```

## Confidentialité

Aucun compte, serveur, suivi analytique ou télémétrie. Les clés API, réglages, corbeille, suggestions en attente et sauvegardes d'annulation restent dans le stockage local du navigateur. Les métadonnées ne sont envoyées qu'au fournisseur IA choisi lorsque vous lancez une fonction IA. Voir [PRIVACY.md](./PRIVACY.md) et [LICENSE](./LICENSE).
