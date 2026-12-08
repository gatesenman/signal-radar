# signal-radar

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

공개 신호에서 스타트업 기회를 찾는 데스크톱 앱

**최신 릴리스:** [v6.1.0](https://github.com/gatesenman/signal-radar/releases/tag/v6.1.0)

공개 신호에서 스타트업 기회를 찾는 데스크톱 앱

## 스크린샷

![레이더 보기](shots/v31-light-radar.png)

*레이더 보기*

![상세 개요](shots/v32-detail-overview.png)

*상세 개요*

![월간 타임라인](shots/v22-light-timeline-month.png)

*월간 타임라인*

![비교](shots/v27-light-compare.png)

*비교*

![대시보드](shots/dashboard.png)

*대시보드*

![보드](shots/board.png)

*보드*

## 설치

이 저장소는 소스를 제공하며 설치 프로그램은 포함하지 않습니다. 6.1은 6.0 종단 간 작업대(사이드바 '작업 순환': 작업대 → 받은편지함 → 기회 작업 공간 → 파이프라인 → 작업 브리프) 위의 반복입니다. 기본적으로 작업대로 들어가고, 만기 작업 알림, 받은편지함의 키보드/일괄 분류, 파이프라인 규율, 바로 이동할 수 있는 브리프, 명령 팔레트에서 작업 만들기, 기회의 한 장 요약, 유지되는 관심 필터가 있습니다. 자세한 내용은 `NOTES-6.1.md`와 `NOTES-6.0.md`입니다.

직접 빌드한 설치 프로그램은 코드 서명되지 않았습니다. Windows SmartScreen이 'Windows가 PC를 보호했습니다'라고 할 수 있으며 **추가 정보 → 그래도 실행**을 클릭할 수 있습니다. 데이터는 Windows의 `%APPDATA%\signal-radar`에 저장됩니다(SQLite 데이터베이스, CC-NEWS 캐시). 시스템 요구 사항: Windows 10/11 x64, 메모리 4GB 이상, 디스크 1GB 이상. 의미 임베딩 모델은 `models/`에 두어야 합니다(오프라인 사용 가능, 약 130MB). 첫 수집에는 네트워크가 필요합니다.

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

