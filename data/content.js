/*
 * MYSTER 사이트 콘텐츠
 * ------------------------------------------------------------
 * 정기 모임, 공지, 멤버, 갤러리 내용은 이 파일만 고치면 됩니다.
 * 사진은 assets/img/ 아래에 넣고 경로를 적어 주세요. 파일이 없으면 빈 회색 박스로 보입니다.
 *
 * 날짜는 "YYYY-MM-DD", 시간은 24시간제 "HH:MM"으로 적습니다.
 * 요일과 D-day는 날짜에서 자동으로 계산됩니다.
 * 오늘 이후 날짜의 모임은 '다음 모임'으로, 지난 모임은 연혁으로 자동 분류됩니다.
 */
window.MYSTER = {
  /* 정기 모임 규칙 (Program 페이지와 홈에 표시) */
  schedule: '매년 1월·7월 넷째 주 목요일 오후 4시',

  /* 참여 기관 (About 페이지) */
  institutions: ['가톨릭대학교', '서울대학교', '연세대학교', '울산대학교', '서울아산병원', 'Qfitter'],

  /* 정기 모임 ----------------------------------------------------
   * talks: 발표 목록. 확정 전 발표는 tentative: true 를 붙이면 '예정'으로 표시됩니다.
   */
  meetings: [
    {
      no: 1, title: 'Kickoff Meeting', date: '2020-04-21', time: '16:00',
      venue: '가톨릭대 성의교정 본관 6층 618호 세미나실', online: true, attendees: 20,
      talks: [
        { speaker: '정유성', affiliation: '서울대', title: 'Rationalized model selection in physiologically-based pharmacokinetic modeling: Theoretical basis on the rate of tissue distribution' },
        { speaker: '임동석', affiliation: '가톨릭대', title: 'Debate on Vz and Vdss' },
      ],
    },
    {
      no: 2, date: '2020-06-30', time: '16:00', venue: '가톨릭대 성의교정 본관 6층 618호 세미나실', online: true, attendees: 20,
      talks: [
        { speaker: '이우열', affiliation: '연세대', title: 'Methodological aspect of TMDD modeling for the first-in-human dose extrapolation from preclinical data' },
        { speaker: '배균섭', affiliation: '울산대, 서울아산병원', title: 'sasLM R package and bioequivalence data analysis' },
      ],
    },
    {
      no: 3, date: '2022-06-08', time: '16:00', venue: '서울대학교 약학대학 143동 101호 (하나홀)', online: true, attendees: 30,
      talks: [
        { speaker: '배형찬', affiliation: '서울약대', title: 'Modeling of equilibrium dialysis for improved estimation of plasma protein binding of drugs and its application to other matrices' },
        { speaker: '차준석', affiliation: '연세의대', title: '오토파지 신호전달경로 모델링' },
      ],
    },
    {
      no: 4, date: '2022-09-21', time: '16:00', venue: '가톨릭대학교 의과대학 옴니버스파크 로비층 L003', online: true, attendees: 25,
      talks: [
        { speaker: '최수인', affiliation: '가톨릭의대', title: 'Tips on Use of Correct Verb Tenses for Non-Native English-speaking Researchers in Scientific Paper' },
      ],
    },
    {
      no: 5, date: '2022-12-12', time: '16:00', venue: '서울아산병원 동관 6층 7세미나실', online: true, attendees: 20,
      talks: [
        { speaker: '배균섭', affiliation: '울산의대', title: '2x2 Table 분석' },
        { speaker: '임동석', affiliation: '가톨릭의대', title: '학회에서 들을 수 없는 교육과 창업 이야기' },
      ],
    },
    {
      no: 6, date: '2023-03-29', time: '16:00', venue: '세브란스병원 에비슨 의생명연구센터(ABMRC) 1층 세미나실', attendees: 25,
      talks: [
        { speaker: '배균섭', affiliation: '울산의대', title: 'Likelihood Interval' },
      ],
    },
    {
      no: 7, date: '2023-11-24', time: '16:00', venue: '가톨릭대학교 성의교정 옴니버스파크 L004', attendees: 25,
      talks: [
        { speaker: '한성필', affiliation: '가톨릭의대', title: '2023 ACoP14 (American Conference on Pharmacometrics): 학회 및 워크샵 주요 내용' },
        { speaker: '최수인', affiliation: '가톨릭의대', title: 'Modeling of Microphysiological Systems to Simulate Human Pharmacokinetics' },
      ],
    },
    {
      no: 8, date: '2024-12-05', time: '16:00', venue: '호텔페이토강남 2층 페이토홀', attendees: 25,
      talks: [
        { speaker: '차화준', affiliation: '가톨릭의대', title: '계량약리학에서의 LLM의 활용' },
        { speaker: '차준석', affiliation: '연세의대', title: 'Phage cocktail PK/PD modeling' },
        { speaker: '강욱', affiliation: '연세의대', title: 'PopPKPD Modeling of G-CSF to Optimize Dosing and Timing for CD34+ Cell Harvesting' },
        { speaker: '최규연', affiliation: '가톨릭의대', title: '임상시험 분야 LLM의 활용과 관련 연구' },
        { speaker: '강주은', affiliation: '가톨릭의대', title: 'ACoP 2024 학회참관기' },
      ],
    },
    {
      no: 9, date: '2027-01-28', time: '16:00', venue: '서울대학교', venueNote: '세부 장소는 추후 안내합니다',
      host: '서울대학교 이우인 교수 연구실',
      talks: [
        { speaker: '지수경', affiliation: '서울대', title: 'Simcyp을 활용한 escitalopram PK modeling', tentative: true },
        { speaker: '서아란', affiliation: '서울대', title: 'Cluster-Gauss Newton Method를 활용한 항체 단백질 modeling', tentative: true },
      ],
    },
  ],

  /* 공지사항: 위에 있을수록 최신 글입니다. 번호(No.)는 자동으로 매겨집니다.
   * meeting: 회차를 적으면 그 모임의 일시·장소·발표 목록이 본문에 자동으로 붙습니다(제목·본문은 직접 적어도 됩니다).
   * poster: 포스터 이미지 경로(assets/img/ 기준). 공지를 펼치면 오른쪽에 보이고, 누르면 크게 볼 수 있습니다. */
  notices: [
    {
      id: 'meeting-9', meeting: 9, date: '2026.12.01',
      title: '제9회 MYSTER 정기 모임 안내 (2027.01.28)',
      body: '제9회 정기 모임이 서울대학교에서 열립니다. 세부 장소와 프로그램은 확정되는 대로 안내합니다.',
    },
    { id: 'meeting-8', meeting: 8, date: '2024.12.05', title: '제8회 MYSTER 정기 모임' },
    { id: 'meeting-7', meeting: 7, date: '2023.11.24', title: '제7회 MYSTER 정기 모임' },
    { id: 'meeting-6', meeting: 6, date: '2023.03.29', title: '제6회 MYSTER 정기 모임', poster: 'notices/poster-2303.jpg' },
    { id: 'meeting-5', meeting: 5, date: '2022.12.12', title: '제5회 MYSTER 정기 모임', poster: 'notices/poster-2212.jpg' },
    { id: 'meeting-4', meeting: 4, date: '2022.09.21', title: '제4회 MYSTER 정기 모임', poster: 'notices/poster-2209.jpg' },
    { id: 'meeting-3', meeting: 3, date: '2022.06.08', title: '제3회 MYSTER 정기 모임', poster: 'notices/poster-2206.jpg' },
    { id: 'meeting-2', meeting: 2, date: '2020.06.30', title: '제2회 MYSTER 정기 모임', poster: 'notices/poster-2006.jpg' },
    { id: 'meeting-1', meeting: 1, date: '2020.04.21', title: 'MYSTER 2020 Kickoff Meeting', poster: 'notices/poster-2004.jpg' },
  ],

  /* 교수진 ---------------------------------------------------------
   * name: 이름(영문), degree: 학위, affiliation: 소속(작은 단위 → 큰 단위 순)
   * major: 전공, interests: 관심 분야 목록(비우면 표시하지 않음)
   * photo: assets/img/ 기준 경로, home/orcid: 링크(비우면 버튼 숨김)
   * 한 분씩 큰 사진과 약력이 나란히 보이고, 스크롤하면 차례로 나타납니다(사진 위치는 좌우 번갈아).
   */
  members: [
    {
      name: 'Wooin Lee', degree: 'Ph.D.',
      affiliation: 'College of Pharmacy, Seoul National University',
      major: 'Molecular Biopharmaceutics & Pharmacokinetics',
      interests: ['Pharmacokinetics & Pharmacodynamics', 'PBPK modeling'],
      photo: 'members/wooin-lee.jpg',
      home: 'https://sites.google.com/view/wlabsnu/',
      orcid: 'https://orcid.org/0000-0001-7805-869X',
    },
    { name: '이름', degree: 'Ph.D.', affiliation: '소속 대학교', major: '전공', interests: ['관심 분야 1', '관심 분야 2'], photo: '', home: '', orcid: '' },
    { name: '이름', degree: 'Ph.D.', affiliation: '소속 대학교', major: '전공', interests: ['관심 분야 1', '관심 분야 2'], photo: '', home: '', orcid: '' },
    { name: '이름', degree: 'Ph.D.', affiliation: '소속 대학교', major: '전공', interests: ['관심 분야 1', '관심 분야 2'], photo: '', home: '', orcid: '' },
  ],

  /* 갤러리 앨범: 날짜(date: 'YYYY.MM') 기준으로 최신 앨범이 자동으로 위에 옵니다.
   * 홈 화면 미리보기에는 가장 최신 사진 3장이 나오고, 그중 첫 장이 큰 박스입니다
   * (최신 앨범의 1·2·3번 사진, 사진이 모자라면 그다음 앨범에서 이어서 가져옵니다).
   * 사진은 assets/img/gallery/ 에 넣고 경로를 적습니다. 포스터처럼 잘리면 안 되는 이미지는
   * { src: 'gallery/파일명.png', fit: 'contain' } 으로 적습니다.
   * 예) { key: '2412', date: '2024.12', title: '제8회 정기 모임', photos: ['gallery/2412-1.jpg', 'gallery/2412-2.jpg'] },
   */
  albums: [
    { key: '2303', date: '2023.03', title: '제6회 정기 모임', photos: ['gallery/2303-1.jpg'] },
    { key: '2212', date: '2022.12', title: '제5회 정기 모임', photos: ['gallery/2212-1.jpg'] },
    { key: '2209', date: '2022.09', title: '제4회 정기 모임', photos: ['gallery/2209-1.jpg'] },
    { key: '2004', date: '2020.04', title: '제1회 정기 모임 · Kickoff', photos: ['gallery/2004-1.jpg'] },
  ],
};
