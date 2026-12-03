# VS Code 스타일 포트폴리오

React + Vite로 만든 VS Code 편집기 모양의 포트폴리오입니다.

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # dist/ 에 배포용 파일 생성
```

## 내용 바꾸기

| 바꿀 것 | 파일 |
|---|---|
| 이름, 인사말, 직무, GitHub 주소 | `src/data/profile.js` |
| 프로젝트 카드 | `src/data/projects.json` |
| 프로젝트 썸네일 | `public/images/projects/` |
| 탐색기·탭에 보이는 파일 이름 | `src/data/files.js` |
| 테마 색상 | `src/styles/global.css` |

### 프로젝트 항목 필드

- `type`: `company` 또는 `personal` (썸네일 위 대각선 리본)
- `name`, `description`, `image`, `tags`
- 링크(있는 것만 버튼으로 표시): `retro`(회고록), `docs`(프로젝트 기술서), `github`, `demo`
