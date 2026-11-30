import SectionHeading from '@/components/ui/SectionHeading'
import { CAREER } from '@/data/portfolio'
import { SECTION_ID } from '@/routes/const'
import Archive from './Archive'
import Timeline from './Timeline'
import { getTenureMonths } from './tenure'
import './styles.scss'

/** 경력: 블록 타임라인 + 초기 경력 아카이브 */
const Career = () => {
  // 연차는 회사별 재직 개월 수의 합으로 계산해서, 해가 바뀌어도 제목을 고치지 않아도 된다
  const years = Math.floor(CAREER.reduce((sum, item) => sum + getTenureMonths(item.start, item.end), 0) / 12)

  return (
    <section id={SECTION_ID.CAREER} className="career" aria-labelledby="career-title">
      <SectionHeading id="career-title" index="02" label="CAREER" title={`${years}년의 경력`} />
      <Timeline />
      <Archive />
    </section>
  )
}

export default Career
