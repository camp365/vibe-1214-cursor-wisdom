# 글빛 — 오늘의 명언

바이브코딩 입문자를 위한 **명언 생성 웹 페이지**입니다.  
버튼 클릭 시 난수로 명언(문구 + 저자)을 보여주고, 복사·공유·사용자 명언 관리·라이트/다크 테마 전환을 지원합니다.

빌드 도구 없이 `index.html` / `style.css` / `app.js` 3파일만으로 동작합니다.

---

## 파일 구조

```
vibe-1214-cursor-wisdom/
├── index.html   # 마크업 · 접근성 · 테마 FOUC 방지 스크립트
├── style.css    # 모바일 퍼스트 레이아웃 · 테마 · 애니메이션
├── app.js       # 명언 로직 · localStorage · 복사/공유 · 테마 토글
└── README.md
```

| 파일 | 역할 |
|------|------|
| `index.html` | 시맨틱 구조, skip-link, 폼, 액션 버튼, 테마 버튼 |
| `style.css` | 반응형 카드 레이아웃, `data-theme` 기반 라이트/다크, 페이드 인 |
| `app.js` | 기본 명언 배열, 랜덤 표시, CRUD, 클립보드/공유, 테마 저장 |

---

## 주요 기능

### 명언 표시
- 기본 명언 **20개**를 로컬 배열로 보관
- **다음 명언** 클릭 시 난수로 선택 (연속 동일 항목 완화)
- 문구 변경 시 **페이드 인** 애니메이션

### 사용자 명언 관리
- 문구·저자 입력 후 **명언 저장**
- 빈 입력 방지(간단한 유효성 검사)
- 저장 목록 표시 및 **삭제**
- `localStorage` 키: `geulbit-custom-quotes`
- 저장한 명언은 기본 명언과 함께 랜덤 풀에 포함

### 복사 · 공유
- **클립보드 복사**: Clipboard API (미지원/비보안 컨텍스트 시 `execCommand` 폴백)
- **공유하기**: Web Share API → 없거나 실패 시 트위터(X) intent 링크로 대체

### 테마
- 헤더 우측 **다크 / 라이트** 토글 버튼
- `html[data-theme="light|dark"]` 로 스타일 전환
- 선택값 `localStorage` 키: `geulbit-theme` 에 저장
- 저장값이 없으면 OS `prefers-color-scheme` 따름
- `<head>` 인라인 스크립트로 첫 페인트 전 테마 적용 (깜빡임 완화)

---

## UI / UX · 접근성

- 모바일 퍼스트, 최대폭 카드(`~34rem`) 중심 레이아웃
- 키보드 접근: 네이티브 `<button>` + focus-visible 스타일, Enter/Space
- skip-link, `aria-live` / `aria-label` / `aria-pressed`
- `prefers-reduced-motion` 시 애니메이션 축소
- 상태 메시지(`role="status"`)로 복사·저장·테마 변경 피드백

---

## 실행 방법

### 방법 1 — 로컬 정적 서버 (권장)

클립보드·공유 API는 보안 컨텍스트(`http://localhost` 등)에서 더 안정적으로 동작합니다.

```bash
npx serve .
```

브라우저에서 안내된 주소(예: `http://localhost:3000`)로 접속합니다.

### 방법 2 — 파일 직접 열기

`index.html`을 더블클릭하거나 브라우저로 열어도 기본 표시·테마·localStorage는 동작합니다.  
일부 환경에서는 클립보드 API가 제한될 수 있습니다.

---

## 기술 요약

| 항목 | 내용 |
|------|------|
| 스택 | HTML · CSS · Vanilla JavaScript |
| 저장소 | `localStorage` (명언, 테마) |
| 폰트 | Newsreader(명언), Manrope(UI) — Google Fonts |
| 테마 | `data-theme` + CSS 변수 |
| 배포 | 정적 호스팅(GitHub Pages, Netlify, Cloudflare Pages 등)에 3파일 업로드 |

---

## 개발 흐름 (참고)

1. 워크스페이스 생성 및 3파일 스캐폴드
2. 하드코딩 명언 배열 · 랜덤 로직 · localStorage CRUD
3. 복사 / 공유 유틸 추가
4. 라이트·다크 테마 토글 추가
5. 모바일·접근성 점검 후 배포

---

## 라이선스

학습·연습용 프로젝트입니다. 자유롭게 수정·확장하세요.
