# signal-radar

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

Настольное приложение, которое находит возможности для стартапов по открытым сигналам

**Последний выпуск:** [v6.1.0](https://github.com/gatesenman/signal-radar/releases/tag/v6.1.0)

Настольное приложение, которое находит возможности для стартапов по открытым сигналам

## Снимки экрана

![Вид радара](shots/v31-light-radar.png)

*Вид радара*

![Обзор подробностей](shots/v32-detail-overview.png)

*Обзор подробностей*

![Месячная шкала времени](shots/v22-light-timeline-month.png)

*Месячная шкала времени*

![Сравнение](shots/v27-light-compare.png)

*Сравнение*

![Панель](shots/dashboard.png)

*Панель*

![Доска](shots/board.png)

*Доска*

## Установка

Этот репозиторий даёт исходный код и не содержит установщика. 6.1 — итерация поверх сквозной рабочей среды 6.0 (боковая «рабочая петля»: рабочая среда → входящие → пространство возможностей → конвейер → рабочий бриф): по умолчанию открывается рабочая среда, напоминания о срочных задачах, клавиатурная и пакетная сортировка входящих, дисциплина конвейера, брифы с переходом, создание задач из командной палитры, одностраничник по возможности и сохраняемые фильтры наблюдения. См. `NOTES-6.1.md` и `NOTES-6.0.md`.

Самостоятельно собранный установщик не подписан. Windows SmartScreen может сообщить «Windows защитила ваш компьютер»; можно нажать **Подробнее → Выполнить в любом случае**. Данные хранятся в Windows `%APPDATA%\signal-radar` (база SQLite, кэш CC-NEWS). Требования: Windows 10/11 x64, не менее 4 ГБ памяти и не менее 1 ГБ диска. Семантическую модель эмбеддингов нужно положить в `models/` (можно офлайн, около 130 МБ). Первому сбору нужна сеть.

## Участие

Приветствуются обращения и запросы на слияние. См. [CONTRIBUTING.md](CONTRIBUTING.md). Если есть [SECURITY.md](SECURITY.md), сообщайте о проблемах безопасности конфиденциально по описанной там процедуре и соблюдайте [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензия

В этом репозитории нет файла LICENSE, поэтому лицензия не указана.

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

