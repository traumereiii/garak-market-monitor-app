# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 작업 규칙

- 코드 탐색: serena MCP 사용
- 코드 작성: vercel-react-best-practices 스킬 사용
- page.tsx에는 단 하나의 React 컴포넌트만 작성
- page.tsx에서 필요한 컴포넌트는 해당 경로의 components 폴더에 작성
- ui 컴포넌트는 shadcn 컴포넌트를 사용하며 없을 경우 추가
- shadcn 컴포넌트가 없을 경우 커스텀 컴포넌트 작성
- 커스텀 공통 컴포넌트는 @/components 폴더에 작성 
- 특정 페이지에서 필요한 데이터를 공유하기 위해 해당 경로의 store 폴더에 Zustand 스토어 작성
- store를 통해 데이터를 공유하고 props 드릴링 최소화
- API 연동이 필요한 경우 lib/api 디렉토리에 TanstackQuery 기반 Hook 작성
- 데이터 모델은 lib/models 디렉토리에 TypeScript 인터페이스로 작성
- 코드 문서화: 한국어로 작성
- 코드 주석: 한국어로 작성
- 커밋 메시지: 한국어로 작성

## 프로젝트 개요

가락시장(Garak Market) 농산물 시세 모니터링 대시보드 애플리케이션. Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 기반.

## 개발 명령어

```bash
# 개발 서버 실행 (localhost:3000)
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 빌드 로컬 실행
npm start

# 린트 검사
npm run lint
```

## 아키텍처

### 기술 스택
- **프레임워크**: Next.js 16 (App Router)
- **UI**: React 19 + shadcn/ui (radix-vega 스타일)
- **스타일링**: Tailwind CSS v4 (OKLch 색상 모델, CSS 변수 테마)
- **아이콘**: @phosphor-icons/react
- **유틸리티**: class-variance-authority (CVA), clsx, tailwind-merge

### 디렉토리 구조
- `app/` - Next.js App Router 페이지 및 레이아웃
- `components/ui/` - shadcn/ui 기반 재사용 UI 컴포넌트
- `lib/utils.ts` - cn() 클래스 병합 유틸리티

### 경로 별칭
- `@/*` → 프로젝트 루트 (예: `@/components/ui/button`)

### 컴포넌트 패턴
- CVA를 사용한 variant 시스템
- `React.ComponentProps<"element"> & VariantProps` 타입 패턴
- `cn()` 유틸리티로 Tailwind 클래스 병합

### 데이터 구조
현재 샘플 데이터 사용 중 (API 연동 대기):
- `Product` - 상품 정보 (품목, 카테고리, 등급별 가격)
- `GradePrice` - 등급별 가격 정보
- `SummaryData` - 시장 요약 통계

### 숫자 포맷팅 유틸리티 (page.tsx 내부)
- `formatPrice()` - 원화 포맷 (KRW)
- `formatVolume()` - 거래량 (백만, 만, 천 단위)
- `formatAmount()` - 금액 (억 단위)
- `formatChangePercent()` - 변동률 (부호 포함)

## 코딩 규칙

### 언어
- **코드 주석**: 한국어
- **커밋 메시지**: 한국어
- **문서화**: 한국어
- **변수명/함수명**: 영어

### UI/스타일
- 한국어 UI (`<html lang="ko">`)
- Pretendard 폰트 사용
- 다크 모드 지원 (`.dark` 클래스)
- 숫자 포맷: `toLocaleString("ko-KR")`

## shadcn/ui 컴포넌트 추가

```bash
npx shadcn@latest add [컴포넌트명]
```

설정: `components.json` (radix-vega 스타일, phosphor 아이콘)
