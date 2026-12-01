import { TONE } from './const'
import type { ArchiveItem, CareerItem, Intro, MoreWork, Profile, StackGroup, Stat, Work } from './type'

// 화면에 들어가는 내용을 모아 둔 파일이다. 내용을 바꿀 때는 이 파일만 고친다.
// 이력서·포트폴리오(2026.10 기준) 내용이다. 문서에 없는 숫자는 넣지 않고, 아직 받지 못한 내용은 자리표시자([…])로 둔다.

export const PROFILE: Profile = {
  name: '오병환',
  nameEn: 'OH Byeonghwan',
  since: '2013',
  current: {
    company: '엠브레이스',
    role: '프론트엔드 개발자',
  },
  email: 'away8909@gmail.com',
  resumeUrl: '#',
  photoUrl: '/images/profile.webp',
  links: {
    github: 'https://github.com/stuckyis',
    linkedin: 'https://www.linkedin.com/in/byeonghwan-oh-874b8b438',
  },
}

export const INTRO: Intro = {
  role: 'DEVELOPER',
  // 셋째 줄은 소개 문장의 "AI-Native Software Engineer"를 줄였다 (SW까지 넣으면 390·430 화면에서 4줄이 된다)
  headline: ['경계 없이', '문제를 해결하는', 'AI-⁠Native 엔지니어'],
  highlight: '경계 없이',
  lead: [
    '안녕하세요!',
    '경력 12년의 프론트엔드 개발자이자',
    // "AI-" 뒤에 U+2060(보이지 않는 문자)을 넣어 좁은 화면에서 하이픈 뒤로 줄이 끊기지 않게 한다
    `AI-⁠Native Software Engineer로 영역을 넓히고 있는 ${PROFILE.name}입니다.`,
    '주로 OTT·미디어 서비스 프로젝트를 진행해 왔습니다.',
  ],
  // 참여한 프로젝트 수 (엠브레이스 6, 에이클라미디어그룹 2, 트리포스 7)
  metric: { label: 'PROJECTS', value: '15' },
}

/**
 * 숫자 띠. 3개를 기준으로 디자인했다 (색은 순서대로 라일락·민트·버터).
 * - 웹 개발 경력: 회사별 재직 기간의 합 (2026.10 기준 12년 2개월)
 * - Frontend 실무: 프론트엔드만 맡은 기간. 에이클라미디어그룹(2020.08~)과 엠브레이스의 합 (6년 2개월). 트리포스는 JSP·SQL까지 맡은 웹 개발이라 뺀다
 * - 프로젝트: 엠브레이스 6, 에이클라미디어그룹 2, 트리포스 7
 */
export const STATS: Stat[] = [
  { value: '12+', label: '년 웹 개발 경력' },
  { value: '6+', label: '년 Frontend 실무' },
  { value: '15', label: '개 프로젝트 참여' },
]

/**
 * 대표 작업. 위에서부터 01, 02 … 순서로 번호가 붙는다. 성과 수치(metrics)·인원(team)은 실제 숫자가 있을 때만 적는다. 내용은 사용자가 정리한 이력서 경력 사항과 같다.
 * 화면 캡처는 포트폴리오 PDF에서 꺼냈다(public/images/works/).
 * CJ ENM AICBP 캡처는 숏츠 제작 화면을 개발 서버로 띄워 찍었다. 사내 API에 접속할 수 없어 데이터(방송·영상)는 샘플이다.
 * 샘플 화면(sampleUrl)은 사용자가 만든 더미 데이터 HTML이다(public/samples/). 캡처도 그 화면을 찍었다.
 */
export const WORKS: Work[] = [
  {
    id: 'visang',
    title: '비상교육 온리원',
    company: '엠브레이스',
    period: '2026.07 ~ 2026.11',
    // 인원 안의 공백은 U+00A0(줄바꿈 없는 공백): 좁은 칸에서 "FE 1"과 "(본인)"이 갈라지지 않게 한다
    team: 'FE\u00a01\u00a0(본인), BE\u00a01',
    summary: '라이브 강의 방송과 재방송·VOD를 시청하며 실시간 채팅·퀴즈에 참여하는 교육 방송 시청 웹 서비스',
    tasks: [
      'LIVE·재방송·VOD 시청 화면 전체 개발',
      'VPE 플레이어 기반 시청 모드별 재생 제어',
      'OBS 송출 화면에 얹는 퀴즈·룰렛·타이머 방송 오버레이 화면 개발',
      '라이브 방송 연동 퀴즈·투표 팝업 개발, 서버 기준 시각 보정으로 기기별 남은 시간 오차 해소',
      'Ncloud Chat SDK 기반 실시간 채팅 및 소켓 연결·재연결 관리',
      'Claude AI를 활용한 화면 개발 및 코드 구조 분석·문서화',
    ],
    // Next.js가 React 프레임워크라 React.js는 따로 적지 않는다
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'VPE', 'Ncloud Chat SDK'],
    tone: TONE.MINT,
    imageUrl: '/images/works/visang-live.webp',
    // 샘플 화면의 재방송(?mode=replay)·VOD(?mode=vod). 실제 서비스 캡처를 보고 배지·제목·시간 모양을 맞췄다
    images: ['/images/works/visang-live-2.webp', '/images/works/visang-live-3.webp'],
    sampleUrl: '/samples/visang-live-viewer.html',
  },
  {
    id: 'cj-enm-aicbp',
    title: 'CJ ENM AICBP',
    company: '엠브레이스',
    period: '2026.03 ~ 2026.07',
    team: 'FE\u00a01\u00a0(본인,\u00a0PL\u00a0겸임)',
    summary: '방송 영상을 AI가 분석 후 추출한 장면으로 숏폼 영상을 간편 제작하는 사내 콘텐츠 제작 포털',
    tasks: [
      'PL로 프로젝트 리딩 및 하이라이트 숏폼 제작 화면 전체 개발',
      'Shaka Player 기반 원본 방송 영상 재생, 장면 호버 미리보기 및 타임라인 구간(시작·종료) 편집 기능 개발',
      '출력 비율(9:16·4:5·1:1·16:9)별 영상 크롭 영역 편집(비율 고정) 및 AI 리프레임 적용 기능 개발',
      '말자막(SRT) 불러오기·편집 및 출력 해상도 기준 자막 위치(상·중·하) 지정 기능 개발',
      'SRT 업로드 → 장면 저장 → 클립 생성 상태 폴링으로 이어지는 숏폼 저장 흐름 및 VAS 등록·내보내기 개발',
      'AI 장면 추출 요청·진행 상태 확인 및 추출 프롬프트 관리 화면 개발',
      'Claude AI를 활용한 화면 개발로 요구사항 반영 및 화면 구현 주기 단축',
    ],
    tags: ['Next.js', 'TypeScript', 'Zustand', 'Tailwind CSS', 'Shaka Player'],
    tone: TONE.PEACH,
    imageUrl: '/images/works/cj-enm-aicbp.webp',
    // 샘플 화면의 다른 메뉴: 지난 방송 목록·지난 방송 상세·내가 만든 숏츠·하이라이트 프롬프트
    images: [
      '/images/works/cj-enm-aicbp-2.webp',
      '/images/works/cj-enm-aicbp-3.webp',
      '/images/works/cj-enm-aicbp-4.webp',
      '/images/works/cj-enm-aicbp-5.webp',
    ],
    sampleUrl: '/samples/cj-enm-aicbp-highlight-shorts.html',
  },
  {
    id: 'ostream-ncp',
    title: 'NCP향 통합 미디어 서비스',
    company: '엠브레이스',
    period: '2024.04 ~ 2026.03',
    team: 'FE\u00a04\u00a0(본인\u00a0포함,\u00a0PL\u00a0겸임), BE\u00a04',
    summary: 'NCP 기반 OTT·미디어 스트리밍 통합 관리 콘솔 서비스',
    tasks: [
      'FE PL로서 프로젝트 초기 구축 및 아키텍처 설계',
      'FE 개발 일정 산정 및 업무 분배, 기획·백엔드 협업 조율',
      '라이브 채널 생성·송출 관리 및 타임라인 기반 편성(EPG) 화면 개발',
      'HLS/DASH 스트리밍 플레이어를 활용한 실시간 채널 모니터링 화면 개발',
      '웹 기반 영상 편집 도구 개발 (타임라인 구간 편집, 9:16 크롭, 숏폼·클립 생성)',
    ],
    tags: ['React.js', 'TypeScript', 'Zustand', 'Video.js', 'Vite', 'SCSS'],
    tone: TONE.LILAC,
    imageUrl: '/images/works/ostream-ncp.webp',
    // 샘플 화면의 채널 상세: 설정 정보·화질 정보·녹화 정보 탭
    images: ['/images/works/ostream-ncp-2.webp', '/images/works/ostream-ncp-3.webp', '/images/works/ostream-ncp-4.webp'],
    sampleUrl: '/samples/ostream-ncp-live-channel.html',
  },
  {
    id: 'cj-enm-genii',
    title: 'CJ ENM GENII',
    company: '엠브레이스',
    period: '2024.10 ~ 2025.02',
    team: 'FE\u00a02\u00a0(본인\u00a0포함,\u00a0PL\u00a0겸임)',
    summary: '방송 영상을 AI로 분석하고 결과를 조회·관리하는 사내 웹 서비스',
    tasks: [
      'FE PL로서 방송 영상 AI 분석 서비스의 프론트엔드 구조 설계 및 분석 화면 개발 리딩',
      'Video.js 기반 VOD 플레이어 공통 컴포넌트를 개발하고 재생 시간·AI 분석 구간 타임라인 연동 구조 설계',
      '공지사항 등록·수정 기능 구현, 사용자 관리 등 운영 화면 개발',
    ],
    tags: ['React.js', 'TypeScript', 'Recoil', 'Video.js', 'CKEditor', 'SCSS', 'Figma'],
    tone: TONE.MINT,
    imageUrl: '/images/works/cj-enm-genii.webp',
    // 샘플 화면: 에피소드 분석 목록, 분석 상세 Overview·AD Marker·Audio 분석
    images: [
      '/images/works/cj-enm-genii-2.webp',
      '/images/works/cj-enm-genii-3.webp',
      '/images/works/cj-enm-genii-4.webp',
      '/images/works/cj-enm-genii-5.webp',
    ],
    sampleUrl: '/samples/cj-enm-genii.html',
  },
  {
    id: 'tving-backoffice',
    title: 'TVING BackOffice',
    company: '엠브레이스',
    period: '2022.06 ~ 2025.06',
    team: 'FE\u00a07\u00a0(본인\u00a0포함), Designer\u00a01',
    summary: '글로벌 OTT 서비스 백오피스 시스템',
    tasks: [
      '영상 업로드 상태를 진행률을 실시간 표시하고, 상태에 따라 자막·음성·영상 저장을 제어하는 VOD 등록 화면 개발',
      '라이브 채널의 화질별 재생 URL 및 타임머신(NDVR) 스트림 설정 기능 개발',
      '채널 편성표 타임라인 UI 및 숏폼·클립 콘텐츠의 노출 기간 예약 기능 개발',
      'S3 이미지 업로드 적용',
      'i18next 한/영 다국어 적용 및 성능 개선',
    ],
    tags: ['React.js', 'TypeScript', 'Recoil', 'Video.js', 'TanStack Table', 'i18next', 'AWS S3 SDK', 'SCSS'],
    tone: TONE.BUTTER,
    imageUrl: '/images/works/tving-backoffice.webp',
    // 샘플 화면: 채널 관리 목록·상세, 홈 편성 관리 주간 스케줄·리스트·편성 상세, 팝업 관리 목록·상세·등록
    images: [
      '/images/works/tving-backoffice-2.webp',
      '/images/works/tving-backoffice-3.webp',
      '/images/works/tving-backoffice-4.webp',
      '/images/works/tving-backoffice-5.webp',
      '/images/works/tving-backoffice-6.webp',
      '/images/works/tving-backoffice-7.webp',
      '/images/works/tving-backoffice-8.webp',
      '/images/works/tving-backoffice-9.webp',
    ],
    sampleUrl: '/samples/tving-backoffice.html',
  },
  {
    id: 'spotv-asia',
    title: 'SPOTV ASIA',
    company: '에이클라미디어그룹',
    period: '2022.02 ~ 2022.04',
    team: 'FE\u00a01\u00a0(본인\u00a0포함), BE\u00a01',
    summary: 'SPOTV NOW 글로벌향 OTT 서비스 소개 웹 서비스',
    tasks: [
      'Vue.js 기반의 SPOTV ASIA OTT 서비스 소개·앱 설치 유도 랜딩 페이지의 PC/모바일 화면 개발',
      'Swiper 기반 자동 재생으로 중계 종목·대회 로고 롤링 영역 구현',
      '라이브 중계·VOD 다시보기·경기 알림 등 주요 기능 소개 섹션을 PC와 모바일 화면에 맞춰 각각 구현',
      'Storybook을 이용하여 앱스토어·구글플레이 연결 영역과 이용약관 팝업 구현',
    ],
    tags: ['Spring Boot', 'JavaScript', 'MySQL', 'Vue.js', 'Storybook'],
    tone: TONE.LILAC_SOFT,
    imageUrl: '/images/works/spotv-asia.webp',
    // 사용자가 보낸 실제 서비스 화면(홈·SCHEDULE·NEWS·OUR PARTNERS). 누구나 볼 수 있는 공개 사이트라 블러 없이 원본 그대로 쓴다.
    // 썸네일은 크게 볼 필요가 없어 뷰어에는 이 4장만 보인다
    images: [
      '/images/works/spotv-asia-2.webp',
      '/images/works/spotv-asia-3.webp',
      '/images/works/spotv-asia-4.webp',
      '/images/works/spotv-asia-5.webp',
    ],
    viewerImagesOnly: true,
    siteUrl: 'https://www.spotvasia.com/',
  },
  {
    id: 'spotv-now',
    title: 'SPOTV NOW',
    company: '에이클라미디어그룹',
    period: '2020.08 ~ 2022.04',
    team: 'FE\u00a05\u00a0(본인\u00a0포함), BE\u00a02',
    summary: '100만명 이상의 트래픽과 20만명 이상의 유료 회원을 지닌 스포츠 OTT 웹 서비스',
    tasks: [
      'Brightcove Player(video.js) 기반 LIVE·VOD 재생, DVR(타임시프트) 및 구독 등급별 화질 제한 기능 개발',
      'LIVE 팝업 플레이어와 4분할·PIP 멀티뷰, 화면별 오디오·전체화면 제어 기능 개발',
      'IMA 기반 프리롤 광고 요청·스킵·클릭 트래킹 및 구독 등급별 노출 규칙, 애드블록 감지 기능 개발',
      'Sendbird 기반 라이브 실시간 채팅(닉네임·공지·도배 제한·임시차단) 및 멀티뷰 채팅방 전환 기능 개발',
      '종목별 경기 일정·스코어 화면 및 선호 팀·리그 설정, 경기 알림 기능 개발',
      'LIVE·VOD·멀티뷰 시청 통계 및 채팅 참여 통계 전송 기능 개발',
    ],
    tags: ['Vue.js', 'Vuex', 'Vue Router', 'Sendbird SDK', 'Less', 'Video.js'],
    tone: TONE.PEACH,
    imageUrl: '/images/works/spotv-now.webp',
    // 사용자가 보낸 실제 서비스 화면: 홈, 일정 MY팀 추가, 일정 오늘의 경기, VOD 재생, 채널 편성표(사이트 로고·계정·하단 회사 정보는 블러 처리),
    // 멀티뷰 샘플 화면(가상 데이터라 블러 없음). 썸네일은 크게 볼 필요가 없어 뷰어에는 이 6장만 보인다
    images: [
      '/images/works/spotv-now-2.webp',
      '/images/works/spotv-now-3.webp',
      '/images/works/spotv-now-4.webp',
      '/images/works/spotv-now-5.webp',
      '/images/works/spotv-now-6.webp',
      '/images/works/spotv-now-7.webp',
    ],
    viewerImagesOnly: true,
    siteUrl: 'https://spotvnow.co.kr/',
  },
]

/** 그 밖의 작업. 3개를 기준으로 디자인했다. 주소(url)가 있으면 카드 전체가 링크가 된다 */
export const MORE_WORKS: MoreWork[] = [
  {
    title: 'Ostream for Coupangplay',
    company: '엠브레이스',
    year: '2025',
    tone: TONE.LILAC_SOFT,
    // 사용자가 보낸 채널 상세 화면. AWS 계정 번호(ARN)·배포 ID·도메인은 가렸다
    imageUrl: '/images/works/ostream-coupangplay.webp',
    // 사용자가 보낸 대시보드·채널 목록·VOD 콘텐츠 목록·파일 업로드 화면. 로고·계정·목록 데이터(ID·이름·파일 경로·현황 숫자)는 블러 처리했다
    images: [
      '/images/works/ostream-coupangplay-2.webp',
      '/images/works/ostream-coupangplay-3.webp',
      '/images/works/ostream-coupangplay-4.webp',
      '/images/works/ostream-coupangplay-5.webp',
    ],
  },
  {
    title: 'LG전자 정밀금형센터 생산관제 실시간 시스템',
    company: '트리포스',
    year: '2018',
    tone: TONE.MINT_SOFT,
    imageUrl: '/images/works/lg-mold-monitoring.webp',
    // 사용자가 보낸 설비 가동 현황·발주 접수 현황·가동률 화면(약 400px). 2배로 키우고 가장자리를 또렷하게 했다
    images: ['/images/works/lg-mold-monitoring-2.webp', '/images/works/lg-mold-monitoring-3.webp', '/images/works/lg-mold-monitoring-4.webp'],
  },
  {
    title: 'KT Sat GNOC 운용지원시스템',
    company: '트리포스',
    year: '2016',
    tone: TONE.BUTTER_SOFT,
    imageUrl: '/images/works/kt-sat-gnoc.webp',
    // 사용자가 보낸 VOC 상담 화면·대시보드(약 630px). 2배로 키우고 가장자리를 또렷하게 했다
    images: ['/images/works/kt-sat-gnoc-2.webp', '/images/works/kt-sat-gnoc-3.webp'],
  },
]

/**
 * 경력 타임라인. 오래된 곳부터 적는다. 퇴사한 달(end)이 없는 곳이 지금 다니는 곳이다.
 * 재직 기간은 입사·퇴사 달로 계산해 보여주고, 타임라인 칸 폭(블록 사이 선 길이)도 재직 기간에 맞춘다.
 */
export const CAREER: CareerItem[] = [
  { start: '2013.10', end: '2019.09', company: '트리포스', role: '웹 개발', summary: 'B2B 웹 서비스와 실시간 관제 시스템 개발·유지보수' },
  { start: '2020.08', end: '2022.04', company: '에이클라미디어그룹', role: '웹 프론트엔드', summary: '스포츠 OTT SPOTV NOW·SPOTV ASIA 웹 개발' },
  {
    start: '2022.06',
    company: '엠브레이스',
    role: '프론트엔드',
    summary: 'TVING 백오피스, CJ ENM GENII·AICBP, 비상교육 온리원, Ostream 웹 서비스 개발',
  },
]

/** 초기 경력 아카이브(트리포스 프로젝트). 최근 것부터 적는다. 펼치면 2열로 보인다 */
export const ARCHIVE: ArchiveItem[] = [
  { period: '2018.08 – 2019.09', name: '사내 내부 프로젝트 운영·유지보수', org: '트리포스' },
  { period: '2018.03 – 2018.07', name: 'LG전자 정밀금형센터 생산관제 실시간 시스템', org: '트리포스' },
  { period: '2017.03 – 2018.01', name: 'V3 사내외 내방객 시스템', org: '트리포스' },
  { period: '2016.05 – 2017.01', name: 'KT Sat GNOC 운용지원시스템', org: '트리포스' },
  { period: '2016.02 – 2016.05', name: 'TSC 포털 시스템', org: '트리포스' },
  { period: '2015.01 – 2016.01', name: 'AT센터 농수산물 사이버거래소', org: '트리포스' },
  { period: '2014.01 – 2014.12', name: '실시간 차량 관제 시스템 유지보수', org: '트리포스' },
]

/**
 * 기술 스택. 분야 4개를 기준으로 디자인했다 (분야와 기술은 사용자가 정한 목록, 2026-12-01).
 * 사용 연수(years)는 넣지 않는다 (사용자 결정 2026-10-26). 칸은 남아 있어서 적으면 이름 옆에 보인다.
 */
export const STACK: StackGroup[] = [
  {
    title: '프레임워크',
    tone: TONE.LILAC,
    items: [
      { name: 'Node.js', short: 'No' },
      { name: 'React.js', short: 'Re' },
      { name: 'Next.js', short: 'Nj' },
      { name: 'Vue.js', short: 'Vu' },
    ],
  },
  {
    title: '언어 및 스타일',
    tone: TONE.MINT,
    items: [
      { name: 'JavaScript ES6', short: 'JS' },
      { name: 'TypeScript', short: 'TS' },
      { name: 'CSS3 (LESS/SCSS)', short: 'Cs' },
      { name: 'Tailwind CSS', short: 'Tw' },
      { name: 'Storybook', short: 'Sb' },
    ],
  },
  {
    title: '플레이어',
    tone: TONE.BUTTER,
    items: [
      { name: 'hls.js', short: 'Hl' },
      { name: 'dash.js', short: 'Da' },
      { name: 'video.js', short: 'Vj' },
      { name: 'shaka-player.js', short: 'Sh' },
    ],
  },
  {
    title: '인프라',
    tone: TONE.PEACH,
    items: [
      { name: 'AWS MediaLive', short: 'ML' },
      { name: 'AWS MediaPackage', short: 'MP' },
      { name: 'AWS MediaConvert', short: 'MC' },
      { name: 'NCP', short: 'NC' },
      { name: 'Amazon S3', short: 'S3' },
      { name: 'Nginx', short: 'Nx' },
      { name: 'PM2', short: 'PM' },
    ],
  },
]
