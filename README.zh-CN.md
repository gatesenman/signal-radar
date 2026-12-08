# 商机雷达 Signal Radar 6.1

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

商机雷达 Signal Radar — AI 创业机会发现桌面应用

**最新发行版:** [v6.1.0](https://github.com/gatesenman/signal-radar/releases/tag/v6.1.0)

AI 创业机会发现桌面应用：从 80+ 个全球公开数据源采集信号，在本机做语义聚类和可解释评分，输出机会陈述、TAM/SAM/SOM、竞争格局、Why Now、产业链卡脖子分析和投委会备忘录。所有结论都附来源链接，假设会明确标注。

本仓库提供源码，不包含安装包。6.1 是在 6.0 端到端工作台（侧栏「工作循环」：工作台 → 收件箱 → 机会工作区 → 管道 → 工作简报）上的迭代：默认进入工作台、到期任务提醒、收件箱键盘/批量分拣、管道纪律、可跳转简报、命令面板建任务、机会一页纸和可持久化的关注筛选。详见 `NOTES-6.1.md` 与 `NOTES-6.0.md`。

自行构建的安装包未做代码签名，Windows SmartScreen 可能提示“Windows 已保护你的电脑”，可点击 **更多信息 → 仍要运行**。数据保存在 Windows 的 `%APPDATA%\signal-radar`（SQLite 数据库、CC-NEWS 缓存）。系统要求：Windows 10/11 x64，内存 4GB 以上，磁盘 1GB 以上。语义嵌入模型需放在 `models/`（离线可用，约 130MB），首次采集需要联网。

- 桌面软件风格：自绘标题栏（最小化/最大化/关闭）、菜单栏（文件/视图/分析/工具/帮助）、工具栏（采集、聚类、行业筛选、报告、IC 备忘录）、可折叠侧边栏、状态栏、右键菜单。
- 图标使用 Remix Icon（Apache-2.0，离线打包）；应用图标见 `build/icon.png` 和 `build/icon.ico`。
- 快捷键：Ctrl+R 采集 · Ctrl+K 搜索（可输入「任务 标题 @机会」） · Ctrl+B 侧边栏 · Ctrl+1…9 切换视图 · Ctrl+E 报告 · Ctrl+M IC 备忘录 · Ctrl+, 设置 · F1 快捷键 · Esc 关闭菜单。

工作台、收件箱、机会工作区、机会看板、工作简报；以及原有的总览、信号流、机会雷达（质量闸门隐藏噪声簇）、机会详情（概览/评分依据/市场规模/竞争格局/单位经济/护城河与风险/画布与验证/证据链）、不对称信息、资本与融资、行业覆盖度（GICS 74 子行业 + 10 个国家/地区）、产业链、论文与统计、宏观与贸易、看板、验证工作流、对比、提醒、数据源、报告与 IC 备忘录、共享、日志、设置。

## 界面截图

![雷达视图](shots/v31-light-radar.png)

*雷达视图*

![详情总览](shots/v32-detail-overview.png)

*详情总览*

![按月时间线](shots/v22-light-timeline-month.png)

*按月时间线*

![对比](shots/v27-light-compare.png)

*对比*

![仪表盘](shots/dashboard.png)

*仪表盘*

![看板](shots/board.png)

*看板*

## 安装

本仓库提供源码，不包含安装包。6.1 是在 6.0 端到端工作台（侧栏「工作循环」：工作台 → 收件箱 → 机会工作区 → 管道 → 工作简报）上的迭代：默认进入工作台、到期任务提醒、收件箱键盘/批量分拣、管道纪律、可跳转简报、命令面板建任务、机会一页纸和可持久化的关注筛选。详见 `NOTES-6.1.md` 与 `NOTES-6.0.md`。

自行构建的安装包未做代码签名，Windows SmartScreen 可能提示“Windows 已保护你的电脑”，可点击 **更多信息 → 仍要运行**。数据保存在 Windows 的 `%APPDATA%\signal-radar`（SQLite 数据库、CC-NEWS 缓存）。系统要求：Windows 10/11 x64，内存 4GB 以上，磁盘 1GB 以上。语义嵌入模型需放在 `models/`（离线可用，约 130MB），首次采集需要联网。

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/signal-radar/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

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

