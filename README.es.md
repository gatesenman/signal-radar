# signal-radar

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Aplicación de escritorio que descubre oportunidades de startups a partir de señales públicas

**Última versión:** [v6.1.0](https://github.com/gatesenman/signal-radar/releases/tag/v6.1.0)

Aplicación de escritorio que descubre oportunidades de startups a partir de señales públicas

## Capturas de pantalla

![Vista de radar](shots/v31-light-radar.png)

*Vista de radar*

![Resumen del detalle](shots/v32-detail-overview.png)

*Resumen del detalle*

![Línea de tiempo mensual](shots/v22-light-timeline-month.png)

*Línea de tiempo mensual*

![Comparar](shots/v27-light-compare.png)

*Comparar*

![Panel](shots/dashboard.png)

*Panel*

![Tablero](shots/board.png)

*Tablero*

## Instalación

Este repositorio ofrece el código fuente y no incluye un instalador. 6.1 es una iteración sobre el banco de trabajo de extremo a extremo de 6.0 (el «ciclo de trabajo» de la barra lateral: banco de trabajo → bandeja de entrada → espacio de oportunidades → canal → informe de trabajo): se entra por defecto al banco de trabajo, recordatorios de tareas vencidas, triaje por teclado y por lotes en la bandeja, disciplina del canal, informes con salto, creación de tareas desde la paleta de comandos, una hoja de una página para una oportunidad y filtros de seguimiento persistentes. Véase `NOTES-6.1.md` y `NOTES-6.0.md`.

Un instalador construido por usted no está firmado. Windows SmartScreen puede indicar «Windows protegió tu PC»; puede pulsar **Más información → Ejecutar de todos modos**. Los datos se guardan en `%APPDATA%\signal-radar` de Windows (base SQLite, caché de CC-NEWS). Requisitos del sistema: Windows 10/11 x64, al menos 4 GB de memoria y al menos 1 GB de disco. El modelo de incrustación semántica debe colocarse en `models/` (usable sin conexión, unos 130 MB). La primera recogida necesita red.

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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

