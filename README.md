# signal-radar

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Desktop app that discovers startup opportunities from public signals

**Latest release:** [v6.1.0](https://github.com/gatesenman/signal-radar/releases/tag/v6.1.0)

Desktop app that discovers startup opportunities from public signals

## Screenshots

![Radar view](shots/v31-light-radar.png)

*Radar view*

![Detail overview](shots/v32-detail-overview.png)

*Detail overview*

![Monthly timeline](shots/v22-light-timeline-month.png)

*Monthly timeline*

![Compare](shots/v27-light-compare.png)

*Compare*

![Dashboard](shots/dashboard.png)

*Dashboard*

![Board](shots/board.png)

*Board*

## Installation

This repository provides source code and does not include an installer. 6.1 is an iteration on the 6.0 end-to-end workbench (the sidebar “work loop”: workbench → inbox → opportunity workspace → pipeline → work brief): the workbench opens by default, due-task reminders, keyboard and bulk triage in the inbox, pipeline discipline, jumpable briefs, creating tasks from the command palette, a one-pager for an opportunity, and persistable watch filters. See `NOTES-6.1.md` and `NOTES-6.0.md`.

A self-built installer is not code-signed. Windows SmartScreen may say “Windows protected your PC”; you can click **More info → Run anyway**. Data is stored under Windows `%APPDATA%\signal-radar` (SQLite database, CC-NEWS cache). System requirements: Windows 10/11 x64, at least 4 GB of memory, and at least 1 GB of disk. The semantic embedding model must be placed in `models/` (usable offline, about 130 MB). The first collection needs a network connection.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/signal-radar/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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

