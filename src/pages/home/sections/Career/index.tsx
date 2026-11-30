import SectionHeading from '@/components/ui/SectionHeading'
import { SECTION_ID } from '@/routes/const'
import Archive from './Archive'
import Timeline from './Timeline'
import './styles.scss'

/** 경력: 블록 타임라인 + 초기 경력 아카이브. 제목은 연차가 바뀌어도 고칠 필요 없게 숫자 없이 쓴다 */
const Career = () => {
  return (
    <section id={SECTION_ID.CAREER} className="career" aria-labelledby="career-title">
      <SectionHeading id="career-title" index="02" label="CAREER" title="경력 사항" />
      <Timeline />
      <Archive />
    </section>
  )
}

export default Career
