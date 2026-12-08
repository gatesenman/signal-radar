# signal-radar

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

公開シグナルからスタートアップの機会を見つけるデスクトップアプリ

**最新リリース:** [v6.1.0](https://github.com/gatesenman/signal-radar/releases/tag/v6.1.0)

公開シグナルからスタートアップの機会を見つけるデスクトップアプリ

## スクリーンショット

![レーダー表示](shots/v31-light-radar.png)

*レーダー表示*

![詳細の概要](shots/v32-detail-overview.png)

*詳細の概要*

![月次タイムライン](shots/v22-light-timeline-month.png)

*月次タイムライン*

![比較](shots/v27-light-compare.png)

*比較*

![ダッシュボード](shots/dashboard.png)

*ダッシュボード*

![ボード](shots/board.png)

*ボード*

## インストール

本リポジトリはソースを提供し、インストーラーは含みません。6.1 は 6.0 のエンドツーエンド作業台（サイドバー「作業サイクル」：作業台 → 受信箱 → 機会ワークスペース → パイプライン → 作業ブリーフ）の上の反復です。既定で作業台に入り、期限タスクの通知、受信箱のキーボード / 一括仕分け、パイプラインの規律、ジャンプできるブリーフ、コマンドパネルでのタスク作成、機会の一枚紙、永続化できる注目フィルター。詳しくは `NOTES-6.1.md` と `NOTES-6.0.md`。

自分で構築したインストーラーはコード署名されていません。Windows SmartScreen が「Windows が PC を保護しました」と出すことがあり、**詳細情報 → 実行する** をクリックできます。データは Windows の `%APPDATA%\signal-radar` に保存されます（SQLite データベース、CC-NEWS キャッシュ）。システム要件：Windows 10/11 x64、メモリ 4GB 以上、ディスク 1GB 以上。意味埋め込みモデルは `models/` に置く必要があります（オフライン利用可、約 130MB）。初回の収集にはネット接続が必要です。

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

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

