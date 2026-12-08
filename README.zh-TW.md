# 商機雷達 Signal Radar 6.1

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

商機雷達 Signal Radar — AI 創業機會發現桌面應用

**最新發行版:** [v6.1.0](https://github.com/gatesenman/signal-radar/releases/tag/v6.1.0)

AI 創業機會發現桌面應用：從 80+ 個全球公開資料源採集信號，在本機做語義聚類和可解釋評分，輸出機會陳述、TAM/SAM/SOM、競爭格局、Why Now、產業鏈卡脖子分析和投委會備忘錄。所有結論都附來源連結，假設會明確標註。

本倉庫提供源碼，不包含安裝包。6.1 是在 6.0 端到端工作檯（側欄「工作循環」：工作檯 → 收件箱 → 機會工作區 → 管道 → 工作簡報）上的迭代：預設進入工作檯、到期任務提醒、收件箱鍵盤/批量分揀、管道紀律、可跳轉簡報、命令面板建任務、機會一頁紙和可持久化的關注篩選。詳見 `NOTES-6.1.md` 與 `NOTES-6.0.md`。

自行構建的安裝包未做程式碼籤名，Windows SmartScreen 可能提示「Windows 已保護你的電腦」，可點擊 **更多資訊 → 仍要運行**。資料保存在 Windows 的 `%APPDATA%\signal-radar`（SQLite 資料庫、CC-NEWS 快取）。系統要求：Windows 10/11 x64，記憶體 4GB 以上，磁碟 1GB 以上。語義嵌入模型需放在 `models/`（離線可用，約 130MB），首次採集需要聯網。

- 桌面軟體風格：自繪標題欄（最小化/最大化/關閉）、菜單欄（文件/視圖/分析/工具/幫助）、工具欄（採集、聚類、行業篩選、報告、IC 備忘錄）、可摺疊側邊欄、狀態欄、右鍵菜單。
- 圖標使用 Remix Icon（Apache-2.0，離線打包）；應用圖標見 `build/icon.png` 和 `build/icon.ico`。
- 快捷鍵：Ctrl+R 採集 · Ctrl+K 搜尋（可輸入「任務 標題 @機會」） · Ctrl+B 側邊欄 · Ctrl+1…9 切換視圖 · Ctrl+E 報告 · Ctrl+M IC 備忘錄 · Ctrl+, 設定 · F1 快捷鍵 · Esc 關閉菜單。

工作檯、收件箱、機會工作區、機會看板、工作簡報；以及原有的總覽、信號流、機會雷達（質量閘門隱藏噪聲簇）、機會詳情（概覽/評分依據/市場規模/競爭格局/單位經濟/護城河與風險/畫布與驗證/證據鏈）、不對稱資訊、資本與融資、行業覆蓋度（GICS 74 子行業 + 10 個國家/地區）、產業鏈、論文與統計、宏觀與貿易、看板、驗證工作流、對比、提醒、資料源、報告與 IC 備忘錄、共享、日誌、設定。

## 介面截圖

![雷達視圖](shots/v31-light-radar.png)

*雷達視圖*

![詳情總覽](shots/v32-detail-overview.png)

*詳情總覽*

![按月時間線](shots/v22-light-timeline-month.png)

*按月時間線*

![對比](shots/v27-light-compare.png)

*對比*

![儀錶盤](shots/dashboard.png)

*儀錶盤*

![看板](shots/board.png)

*看板*

## 安裝

本倉庫提供源碼，不包含安裝包。6.1 是在 6.0 端到端工作檯（側欄「工作循環」：工作檯 → 收件箱 → 機會工作區 → 管道 → 工作簡報）上的迭代：預設進入工作檯、到期任務提醒、收件箱鍵盤/批量分揀、管道紀律、可跳轉簡報、命令面板建任務、機會一頁紙和可持久化的關注篩選。詳見 `NOTES-6.1.md` 與 `NOTES-6.0.md`。

自行構建的安裝包未做程式碼籤名，Windows SmartScreen 可能提示「Windows 已保護你的電腦」，可點擊 **更多資訊 → 仍要運行**。資料保存在 Windows 的 `%APPDATA%\signal-radar`（SQLite 資料庫、CC-NEWS 快取）。系統要求：Windows 10/11 x64，記憶體 4GB 以上，磁碟 1GB 以上。語義嵌入模型需放在 `models/`（離線可用，約 130MB），首次採集需要聯網。

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/signal-radar/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

