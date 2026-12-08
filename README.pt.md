# signal-radar

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Aplicação de ambiente de trabalho que descobre oportunidades de startups a partir de sinais públicos

**Última versão:** [v6.1.0](https://github.com/gatesenman/signal-radar/releases/tag/v6.1.0)

Aplicação de ambiente de trabalho que descobre oportunidades de startups a partir de sinais públicos

## Capturas de ecrã

![Vista de radar](shots/v31-light-radar.png)

*Vista de radar*

![Visão geral do detalhe](shots/v32-detail-overview.png)

*Visão geral do detalhe*

![Linha temporal mensal](shots/v22-light-timeline-month.png)

*Linha temporal mensal*

![Comparar](shots/v27-light-compare.png)

*Comparar*

![Painel](shots/dashboard.png)

*Painel*

![Quadro](shots/board.png)

*Quadro*

## Instalação

Este repositório fornece o código-fonte e não inclui um instalador. 6.1 é uma iteração sobre a bancada de ponta a ponta da 6.0 (o «ciclo de trabalho» da barra lateral: bancada → caixa de entrada → espaço de oportunidades → canal → briefing de trabalho): entra-se por predefinição na bancada, lembretes de tarefas vencidas, triagem por teclado e em lote na caixa de entrada, disciplina do canal, briefings com salto, criação de tarefas a partir da paleta de comandos, uma folha de uma página para uma oportunidade e filtros de acompanhamento persistentes. Ver `NOTES-6.1.md` e `NOTES-6.0.md`.

Um instalador construído por si não está assinado. O Windows SmartScreen pode indicar «O Windows protegeu o seu PC»; pode clicar em **Mais informações → Executar mesmo assim**. Os dados são guardados em `%APPDATA%\signal-radar` do Windows (base SQLite, cache CC-NEWS). Requisitos do sistema: Windows 10/11 x64, pelo menos 4 GB de memória e pelo menos 1 GB de disco. O modelo de incorporação semântica deve ser colocado em `models/` (utilizável sem ligação, cerca de 130 MB). A primeira recolha precisa de rede.

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

