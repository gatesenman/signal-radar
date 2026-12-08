# signal-radar

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Application bureau qui découvre des opportunités de startups à partir de signaux publics

**Dernière version:** [v6.1.0](https://github.com/gatesenman/signal-radar/releases/tag/v6.1.0)

Application bureau qui découvre des opportunités de startups à partir de signaux publics

## Captures d'écran

![Vue radar](shots/v31-light-radar.png)

*Vue radar*

![Aperçu du détail](shots/v32-detail-overview.png)

*Aperçu du détail*

![Chronologie mensuelle](shots/v22-light-timeline-month.png)

*Chronologie mensuelle*

![Comparer](shots/v27-light-compare.png)

*Comparer*

![Tableau de bord](shots/dashboard.png)

*Tableau de bord*

![Tableau](shots/board.png)

*Tableau*

## Installation

Ce dépôt fournit le code source et ne contient pas d'installeur. 6.1 est une itération sur le banc de travail de bout en bout de 6.0 (la « boucle de travail » de la barre latérale : banc de travail → boîte de réception → espace d'opportunités → pipeline → brief de travail) : entrée par défaut sur le banc de travail, rappels de tâches arrivées à échéance, tri au clavier et par lots dans la boîte de réception, discipline du pipeline, briefs pouvant être ouverts par saut, création de tâches depuis la palette de commandes, une page unique pour une opportunité et des filtres de suivi persistants. Voir `NOTES-6.1.md` et `NOTES-6.0.md`.

Un installeur construit par vous-même n'est pas signé. Windows SmartScreen peut indiquer « Windows a protégé votre ordinateur » ; vous pouvez cliquer **Plus d'informations → Exécuter quand même**. Les données sont stockées sous `%APPDATA%\signal-radar` de Windows (base SQLite, cache CC-NEWS). Prérequis : Windows 10/11 x64, au moins 4 Go de mémoire et au moins 1 Go de disque. Le modèle d'embeddings sémantiques doit être placé dans `models/` (utilisable hors ligne, environ 130 Mo). La première collecte nécessite une connexion réseau.

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/signal-radar/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/signal-radar/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

