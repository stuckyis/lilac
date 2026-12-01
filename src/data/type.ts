import type { Tone } from './const'

/** 외부 프로필 링크 */
export interface SocialLinks {
  github: string
  linkedin: string
}

/** 기본 정보. 헤더, 첫 화면, 연락 섹션에서 같이 쓴다. */
export interface Profile {
  name: string
  /** 영문 이름. 연락 섹션 아래 푸터에 쓴다 (예: 'HONG Gildong') */
  nameEn: string
  /** 경력을 시작한 연도 (예: '2016') */
  since: string
  /** 지금 일하는 곳 */
  current: {
    company: string
    role: string
  }
  email: string
  /** 이력서 PDF 주소 */
  resumeUrl: string
  /** 프로필 사진 주소. 없으면 자리표시 원을 보여준다 */
  photoUrl?: string
  links: SocialLinks
}

/** 첫 화면 소개 */
export interface Intro {
  /** 라벨 앞부분 (예: 'FRONTEND ENGINEER'). 뒤에 `· SINCE 시작 연도`가 붙는다 */
  role: string
  /** 큰 문장. 한 칸이 한 줄이다 */
  headline: string[]
  /** 큰 문장에서 라일락 바탕으로 강조할 단어 */
  highlight: string
  /** 소개 문장. 한 칸이 한 줄이다 */
  lead: string[]
  /** 오른쪽 지표 패널(막대그래프 카드)의 라벨과 수치 (예: { label: 'PROJECTS', value: '13' }) */
  metric: Metric
}

/** 숫자 띠의 숫자 하나. 설명은 숫자 뒤에 이어 읽히도록 쓴다 (예: '10+' + '년 차 프론트엔드 경력') */
export interface Stat {
  value: string
  label: string
}

/** 수치 하나 (대표 작업 성과, 첫 화면 지표 패널). 설명은 수치 뒤에 이어 읽히도록 쓴다 (예: '+32%' + '전환율 개선') */
export interface Metric {
  value: string
  label: string
}

/** 대표 작업 */
export interface Work {
  /** 목록 선택에 쓰는 고유 id */
  id: string
  title: string
  company: string
  /** 일정 (예: '2026.03 ~ 2026.07') */
  period: string
  /** 인원. PL 등 맡은 역할도 함께 적는다 (예: 'FE 1 (본인, PL 겸임), BE 1'). 모르면 비워 둔다 */
  team?: string
  /** 무엇을, 누구를 위해 만들었는지 한 줄 */
  summary: string
  /** 맡은 일. 이력서 담당 업무와 같은 문구를 쓴다 (보통 2~4개, 이력서와 맞춘 작업은 6~7개). 요약 아래에 목록으로 보여준다 */
  tasks?: string[]
  /** 성과 수치 2개. 실제 숫자가 없으면 비워 둔다 (성과 칸을 그리지 않는다) */
  metrics?: [Metric, Metric]
  /** 사용 기술. 비어 있으면 목록을 그리지 않는다 */
  tags: string[]
  /** 썸네일 바탕색 (대표 화면 캡처가 없을 때) */
  tone: Tone
  /** 대표 화면 캡처 이미지 주소. 썸네일을 누르면 뷰어에서 크게 본다 */
  imageUrl?: string
  /** 뷰어에서 대표 화면 다음에 넘겨 볼 화면 캡처 주소 */
  images?: string[]
  /** true면 뷰어에서 대표 화면(imageUrl)은 빼고 images만 보여준다. 썸네일 이미지가 뷰어로 크게 볼 만한 화면이 아닐 때 쓴다 */
  viewerImagesOnly?: boolean
  /** 케이스 스터디 주소. 있을 때만 버튼을 보여준다 */
  caseUrl?: string
  /** 직접 눌러 볼 수 있는 샘플 화면 주소(public/samples/). 있을 때만 "샘플 화면 보기" 버튼을 보여준다 */
  sampleUrl?: string
  /** 지금 운영 중인 실제 서비스 주소. 있을 때만 "화면 보기" 버튼(새 창)을 보여준다. 샘플과 달리 좁은 화면에서도 보인다 */
  siteUrl?: string
}

/** 그 밖의 작업 (카드) */
export interface MoreWork {
  title: string
  company: string
  year: string
  tone: Tone
  /** 화면 캡처 이미지 주소. 썸네일을 누르면 뷰어에서 크게 본다 (url이 있으면 카드가 링크라서 뷰어 없이 링크로 연다) */
  imageUrl?: string
  /** 뷰어에서 첫 화면 다음에 넘겨 볼 화면 캡처 주소 */
  images?: string[]
  /** 자세히 볼 주소. 있으면 카드 전체가 링크가 된다 */
  url?: string
}

/** 경력 타임라인의 마디 하나 (회사) */
export interface CareerItem {
  /** 입사한 달 ('YYYY.MM') */
  start: string
  /** 퇴사한 달 ('YYYY.MM'). 없으면 지금 다니는 곳이다 (타임라인에서 강조하고 기간 끝에 NOW를 붙인다) */
  end?: string
  company: string
  role: string
  /** 이때 맡은 일 한 줄 */
  summary: string
}

/** 초기 경력 아카이브의 프로젝트 하나 */
export interface ArchiveItem {
  /** 기간 (예: '2016.03 – 2016.11') */
  period: string
  name: string
  org: string
}

/** 기술 하나 */
export interface StackItem {
  name: string
  /** 아이콘 칸에 넣을 두 글자 (예: 'Re', 'TS') */
  short: string
  /** 사용 연수 (예: '7년'). 모르면 비워 둔다 */
  years?: string
}

/** 기술 분야 카드 */
export interface StackGroup {
  /** 분야 제목 (예: '플레이어') */
  title: string
  /** 아이콘 칸 색 */
  tone: Tone
  items: StackItem[]
}
