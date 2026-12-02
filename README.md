# NEON CELL by ST1 — Vue 3 Landing Page & Brand Identity

주식회사 에스티원(ST1)의 차세대 재생 바이오 브랜드 **NEON CELL** 홍보용 랜딩페이지 및 BI(Brand Identity) 시스템입니다.

## 1. 즉시 미리보기 (Node.js 없이 바로 실행)
- `standalone-preview.html` 파일을 Chrome / Edge 브라우저로 바로 열면 Vue 3 기반의 전체 랜딩페이지와 인터랙티브 기능(BI 테마 전환, NTA 엑소좀 차트, 더셀젯 4모드·9단계 시뮬레이터, 라인업 탭, 제휴 상담 폼)을 즉시 확인할 수 있습니다.

## 2. Vue 3 + Vite 개발 서버 실행 (Node.js 설치 환경)
```bash
npm install
npm run dev
```

## 3. 프로덕션 빌드
```bash
npm run build
```

## 4. BI 에셋
- `public/logo-neon-cell.svg`: NEON CELL 공식 벡터 로고 (Hex-Nucleus 심볼 + 워드마크 + ST1 lockup)
- `src/components/NeonCellLogo.vue`: Dark / Light / Bio-Cyan 3종 테마 지원 Vue 컴포넌트
