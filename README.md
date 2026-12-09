# 플레이팩토 지점 사이트 (React + Vite)

지점 소개·상담 신청용 반응형(PC/모바일) 사이트입니다.

## GitHub에 올려서 바로 확인하기

1. GitHub에서 새 저장소를 만들고, 이 폴더(`react-app`)의 내용을 올립니다. (기본 브랜치 `main`)
2. 저장소 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 선택합니다. (처음 1회)
3. 이후 `main`에 push 할 때마다 자동으로 빌드·배포됩니다. (저장소 **Actions** 탭에서 진행 확인)
4. 주소: `https://<GitHub아이디>.github.io/<저장소이름>/`

> 첫 push 때 Pages 설정 전에 워크플로가 실패할 수 있습니다. 2번 설정 후 Actions 탭에서 **Re-run** 하세요.

## 내 컴퓨터에서 확인

```bash
npm install
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # dist/ 생성
npm run preview  # 빌드 결과 미리보기
```

Node.js 18 이상 필요.

## 어디를 수정하나요?

| 바꾸고 싶은 것 | 파일 |
|---|---|
| 지점명·전화·주소·운영시간·수강료 | `src/config/branch.js` |
| 장점·통계·로드맵·FAQ·수업 흐름 문구 | `src/data/content.js` |
| 4세 수업 교구·수업 흐름 | `src/data/content.js` 의 `AGE4_TOOLS`, `AGE4_FLOW` (본사 플레이팩토 키즈 STEP 2 공개 자료 기준) |
| 방학 특강 팝업 문구 (7월·12월에만 노출) | `src/data/content.js` 의 `SPECIAL` — 미리보기는 주소 뒤에 `?popup=summer` / `?popup=winter` |
| 갤러리 사진 | `public/images/` 에 파일 추가 + `src/data/content.js` 의 `GALLERY` |
| 섹션 구성/레이아웃 | `src/components/*.jsx` |
| 색상·글꼴·간격 | `src/styles/global.css` (맨 위 `:root` 변수) |

분홍색 배경으로 표시된 문구는 지점 정보로 교체가 필요한 부분입니다.

## 참고

- 시장 수치 출처: 국가데이터처·교육부 2025 사교육비조사 / 한국의 사회동향 2025
- 교구·교재 정보는 본사 공개 자료 기준입니다. 로고·이미지 사용 및 "공식 지정" 표기는 본사 확인 후 사용하세요.
- 상담 폼은 백엔드 없이 문자 앱을 여는 방식입니다. 필요하면 네이버폼/구글폼/카카오 채널로 교체할 수 있습니다.
