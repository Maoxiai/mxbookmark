<div align="center">
  <img src="./assets/logo.png" width="160" alt="MxBookmark 로고" />
  <h1>猫夏 AI 북마크 관리자</h1>
  <p><strong>MxBookmark · Chrome 사이드 패널에서 실행되는 AI 북마크 관리자</strong></p>
</div>

**언어:** [简体中文](./README.md) | [English](./README.en.md) | [繁體中文](./README.zh-TW.md) | [日本語](./README.ja.md) | **한국어** | [Español](./README.es.md) | [Français](./README.fr.md) | [Deutsch](./README.de.md) | [Русский](./README.ru.md) | [Türkçe](./README.tr.md)

MxBookmark는 로컬 우선 Chrome 사이드 패널 확장 프로그램입니다. 자연어로 정리 목표를 설명하면 변경 사항을 먼저 미리 보여 주고, 로컬 백업과 원클릭 실행 취소 기능으로 안전하게 적용합니다.

## 주요 기능

- **모든 루트를 지원하는 AI 정리:** 북마크 바, 기타 북마크, 모바일 북마크를 함께 처리하며 북마크 바로 옮기거나 다른 루트 안에서 정리할 수 있습니다.
- **적용 전 미리보기:** 이동, 이름 변경, 새 폴더, 삭제 항목을 하나씩 검토할 수 있습니다.
- **안전한 실행 취소:** 루트 간 이동도 원래 위치로 되돌릴 수 있습니다.
- **받은편지함:** 최근 북마크의 제목과 폴더 추천을 만들고 개별 또는 일괄 적용할 수 있습니다.
- **북마크 진단:** 중복·유사 링크, 추적 매개변수, 404, HTTPS 업그레이드, 빈 폴더를 검사합니다.
- **인사이트 및 내보내기:** 상태 점수, 도메인 분포, 폴더 통계, 저장 시기를 확인하고 CSV/JSON으로 내보냅니다.
- **로컬 휴지통:** 삭제한 항목을 복원할 수 있으며 설정한 기간이 지나면 자동 정리됩니다.
- **9개 UI 언어:** 중국어 간체, English, 日本語, 한국어, Español, Français, Deutsch, Русский, Türkçe.
- **BYOK:** Google Gemini, OpenAI, Anthropic, xAI, Groq, DeepSeek를 지원하며 키와 북마크 정보는 로컬에 보관됩니다.

## 빌드 및 설치

```bash
pnpm install
pnpm run build
```

chrome://extensions/에서 개발자 모드를 켜고 “압축해제된 확장 프로그램을 로드합니다”를 선택한 뒤 .output/chrome-mv3 폴더를 지정합니다. GitHub Releases의 Chrome ZIP은 빌드된 확장 패키지이며 Chrome 웹 스토어 업로드 또는 로컬 설치에 사용합니다. 소스 코드가 아닙니다.

## AI 사용 예시

```text
북마크 바, 기타 북마크, 모바일 북마크를 주제별로 정리하여 북마크 바로 모아 주세요.
```

```text
모바일 북마크만 주제별로 정리하고 모바일 북마크 아래에 유지해 주세요.
```

## 개인정보 보호

계정, 백엔드, 분석 또는 텔레메트리가 없습니다. API 키, 설정, 휴지통, 대기 중인 추천, 실행 취소 스냅샷은 브라우저 로컬 저장소에 보관됩니다. AI 기능을 실행할 때만 필요한 메타데이터가 선택한 제공업체로 전송됩니다. 자세한 내용은 [PRIVACY.md](./PRIVACY.md)와 [LICENSE](./LICENSE)를 참고하세요.
