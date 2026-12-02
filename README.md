# MYSTER

Multidisciplinary Young Scientists Talk Exposure-Response — https://god-junseong.github.io/MYSTER/

빌드 단계 없는 정적 사이트입니다(HTML + CSS + 바닐라 JS).

## 내용 고치기
- **정기 모임 · 공지 · 멤버 · 갤러리**: `data/content.js`만 고치면 됩니다.
  - `meetings`: 날짜가 오늘 이후인 첫 모임이 홈의 'Next Meeting'과 Program 페이지 상단에 D-day와 함께 나오고, 모든 모임이 연도별 연혁에 정리됩니다. 요일·D-day·연혁 연도는 날짜에서 자동 계산됩니다.
  - 확정 전 발표는 `tentative: true`를 붙이면 '예정' 표시가 붙습니다.
  - About 페이지의 숫자(시작 연도, 모임 횟수, 발표 수, 참여 기관 수)도 이 데이터에서 자동으로 계산됩니다.
- **홈 문구**: `index.html`, **About · Contact 문구**: `about/index.html`, `contact/index.html`에서 직접 고칩니다.
- **메뉴 · 푸터**: 일곱 페이지 파일에 똑같이 들어 있으니, 바꿀 때는 일곱 곳 모두 고쳐야 합니다.
- **CSS/JS를 고친 뒤**에는 모든 페이지의 `?v=숫자`를 하나 올려야 방문자 브라우저가 새 파일을 받습니다.
- **사진**: `assets/img/`에 넣고 `data/content.js`에 경로를 적습니다(없으면 빈 회색 박스). 포스터처럼 잘리면 안 되는 이미지는 `{ src: '...', fit: 'contain' }`으로 적습니다. 사진을 누르면 크게 볼 수 있습니다.
  - `hero.jpg`: 홈 상단 배경 사진(없으면 노출-반응 곡선 그래픽만 보임)
  - `members/prof-1.jpg` … `prof-4.jpg`
  - `gallery/…`: 앨범 사진. 최신 앨범이 자동으로 위에 오고, 홈에는 최신 사진 3장(첫 장이 큰 박스)이 나옵니다.

## 로고
`assets/img/favicon.svg`: 세로축(파랑) + 가로축 위의 노출-반응(Emax) 곡선과 EC50 점. 이름의 Exposure-Response에서 따왔습니다.
`apple-touch-icon.png`(휴대폰 홈 화면), `og-image.png`(카카오톡 등 링크 공유 미리보기)도 같은 디자인입니다.

## 구조
```
index.html            Home          → /MYSTER/
about/index.html      About         → /MYSTER/about/
program/index.html    Program       → /MYSTER/program/  (다음 모임 + 모임 연혁)
members/index.html    Members       → /MYSTER/members/
notice/index.html     Notice        → /MYSTER/notice/   (특정 공지: /MYSTER/notice/#web)
gallery/index.html    Gallery       → /MYSTER/gallery/  (특정 앨범: /MYSTER/gallery/#album-2412)
contact/index.html    Contact       → /MYSTER/contact/
assets/css/style.css
assets/js/main.js     콘텐츠 렌더링, 모바일 메뉴, D-day, 연혁 타임라인, 사진 확대 보기
data/content.js       정기 모임 / 공지 / 멤버 / 앨범 데이터
```

## 로컬 미리보기
저장소 폴더에서 `python3 -m http.server`를 실행한 뒤 http://localhost:8000/ 을 여세요.
