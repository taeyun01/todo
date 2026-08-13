<!-- 해당 주석은 읽지 말고 적용하지도 말 것!
    CLAUDE.md 파일은 처음부터 완벽하게 작성하려고 하지 말고
     반복되는 걸 하나씩 추가하며 키우기
     ex) 클로드가 같은 실수할 때, -> "이렇게 하지마" 한 줄 추가
     같은 설명을 또 하고 있을 때 -> 그 내용을 적어두기
     클로드가 알면 좋을 것을 발견할 때 -> 하나씩 정리 -->

프로젝트 개요는 @REDAME.md 를 참조합니다.

# CLAUDE.md

이 파일은 이 저장소에서 작업하는 Claude Code(claude.ai/code)에게 제공되는 가이드입니다.

## 명령어

- `npm run dev` — 개발 서버 실행 (Next.js App Router, http://localhost:3000)
- `npm run build` — 프로덕션 빌드
- `npm run start` — 프로덕션 빌드 실행
- `npm run lint` — ESLint 실행 (`eslint.config.mjs`의 flat config, `eslint-config-next` 확장)

`package.json`에 테스트 러너가 없어 테스트 스위트는 구성되어 있지 않습니다.

참고: `tsconfig.json`은 프로젝트 루트에 있어야 합니다(`@/*` → `./*` 경로 매핑 포함). 예전에 `components/tsconfig.json`으로 잘못 위치했던 적이 있는데, Next.js가 루트 tsconfig를 못 찾으면 `paths` 매핑이 없는 새 tsconfig.json을 자동 생성해 `@/components/...` 같은 절대경로 import가 깨지니 주의할 것.

## 아키텍처

이 프로젝트는 강의용 스타터로 사용되는 작은 Next.js(App Router) + React 19 + Tailwind v4 할일 앱입니다. 모든 상태는 클라이언트 사이드 메모리에만 존재하며, 백엔드나 API 라우트, 영속성 계층은 없습니다.

- `app/page.tsx`가 유일하게 상태를 가진 컴포넌트입니다(`"use client"`). `lib/mock-data.ts`로 초기화된 `todos` 배열을 `useState`로 소유하고, `addTodo` / `toggleTodo` / `deleteTodo`를 정의합니다. 하위 컴포넌트들은 모두 프레젠테이셔널(presentational)하며 props로 데이터/콜백을 전달받습니다 — 별도의 상태 관리 라이브러리나 context는 없습니다.
- `app/layout.tsx`는 루트 HTML 셸을 구성하며, 앱을 모바일 스타일의 고정 너비 카드(`max-w-md`)로 가운데 정렬합니다.
- `components/`는 프레젠테이셔널 컴포넌트이며, `Header.tsx`(인터랙션·훅 없음)를 제외하고 모두 `"use client"`입니다:
  - `Header.tsx` — 제목과 남은 할일 개수 (`lib/utils.ts#countRemaining` 사용)
  - `TodoInput.tsx` — controlled input, 제출/Enter 시 `onAdd(text)` 호출
  - `FilterBar.tsx` — 필터 버튼(전체/진행중/완료)을 렌더링하지만 **실제로 연결되어 있지 않습니다**: `onClick` 핸들러가 없고 `page.tsx`에 필터 상태 자체가 아직 존재하지 않습니다. `lib/types.ts#Filter`를 사용하는 필터링 로직은 미구현 상태입니다.
  - `TodoList.tsx` / `TodoItem.tsx` / `Checkbox.tsx` — 목록을 렌더링; `Checkbox`는 네이티브 `<input>`이 아니라 커스텀 `role="checkbox"` 버튼입니다
- `lib/types.ts` — 앱 전반에서 공유되는 `Todo`, `Filter` 타입 정의
- `lib/mock-data.ts` — 초기 `todos` 상태를 위한 시드 데이터
- `lib/utils.ts` — `fd()`는 날짜 문자열을 한국어 형식(`YYYY년 MM월 DD일`)으로 변환합니다; `countRemaining()`은 현재 `todos.length`(전체 개수)를 반환하며, 이름이나 "남은 할일"이라는 용도와 달리 완료 여부로 필터링하지 않습니다. 두 개의 `TODO` 주석이 예정된 기능(마감일 기준 정렬, 우선순위(높음/보통/낮음) 필드)을 표시하고 있습니다.

UI 텍스트는 한국어입니다. 강조 색상 `#D97757`은 테마 토큰으로 정의되지 않고 여러 컴포넌트에서 Tailwind arbitrary value(`bg-[#D97757]` 등)로 산발적으로 사용됩니다.

## 코딩 컨벤션

- 들여쓰기는 2칸
- 컴포넌트는 components 폴더로 분리, 타입은 lib/types.ts 파일로 분리

## 커밋 메세지

- 커밋 메세지는 길지 않고 핵심만 간결하게
