import BlockMark from '@/components/ui/BlockMark'
import { BLOCK_MARK_VARIANT } from '@/components/ui/BlockMark/const'
import { ArrowRightIcon } from '@/components/ui/Icon'
import ImageViewer from '@/components/ui/ImageViewer'
import type { Work } from '@/data/type'
import clsx from 'clsx'

interface WorkDetailProps {
  work: Work
  /** "샘플 화면 보기"를 보여줄지. 샘플은 PC 화면으로 만든 작업이라 아코디언(좁은 화면)에서는 뺀다 */
  showSample?: boolean
}

/**
 * 대표 작업 상세: 썸네일 아래에 이력서 경력 사항과 같은 형식(일정·인원·설명, 담당 업무 목록)으로 쓰고, 성과 수치·기술·샘플 화면·케이스 스터디를 붙인다.
 * 탭 패널(PC)과 아코디언(좁은 화면)이 같이 쓴다. 인원·담당 업무·성과 수치·기술·샘플 화면·케이스 스터디는 데이터에 있을 때만 보여준다.
 */
const WorkDetail = ({ work, showSample = true }: WorkDetailProps) => {
  // 프로젝트명은 목록(PC 탭·좁은 화면 아코디언)의 제목에 있어서 뺀다
  const rows = [
    ['일정', work.period],
    ['인원', work.team],
    ['설명', work.summary],
  ].filter(([, value]) => value)

  return (
    <div className="work-detail">
      <div className={clsx('work-detail__thumb', `work-detail__thumb--${work.tone}`)}>
        {work.imageUrl ? (
          // 누르면 뷰어에서 잘리지 않은 화면과 추가 화면을 넘겨 본다
          <ImageViewer
            title={work.title}
            images={work.viewerImagesOnly && work.images?.length ? work.images : [work.imageUrl, ...(work.images ?? [])]}
          >
            {/* 첫 화면 아래에 있어서, 가까워질 때 불러온다 */}
            <img className="work-detail__image" src={work.imageUrl} alt="" loading="lazy" decoding="async" />
          </ImageViewer>
        ) : (
          <div className="work-detail__placeholder" aria-hidden>
            <BlockMark size={72} variant={BLOCK_MARK_VARIANT.ON_PASTEL} />
            <span className="work-detail__caption">[대표 화면 캡처]</span>
          </div>
        )}
      </div>

      <div className="work-detail__body">
        <dl className="work-detail__info">
          {rows.map(([label, value]) => (
            <div key={label} className="work-detail__row">
              <dt>{label}:</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        {work.tasks && (
          <div className="work-detail__duties">
            <p className="work-detail__duties-title" aria-hidden>
              담당 업무:
            </p>
            <ul className="work-detail__tasks" role="list" aria-label="담당 업무">
              {work.tasks.map(task => (
                <li key={task} className="work-detail__task">
                  {task}
                </li>
              ))}
            </ul>
          </div>
        )}

        {work.metrics && (
          <ul className="work-detail__metrics" role="list">
            {work.metrics.map(metric => (
              <li key={metric.label} className="work-detail__metric">
                <strong className="work-detail__metric-value">{metric.value}</strong>{' '}
                <span className="work-detail__metric-label">{metric.label}</span>
              </li>
            ))}
          </ul>
        )}

        {work.tags.length > 0 && (
          <ul className="work-detail__tags" role="list" aria-label="사용 기술">
            {work.tags.map(tag => (
              <li key={tag} className="work-detail__tag">
                {tag}
              </li>
            ))}
          </ul>
        )}

        {showSample && work.sampleUrl && (
          <a className="work-detail__link" href={work.sampleUrl} target="_blank" rel="noopener noreferrer">
            샘플 화면 보기 <span className="visually-hidden">(새 창에서 열림)</span>
            <ArrowRightIcon size={18} />
          </a>
        )}

        {work.siteUrl && (
          <a className="work-detail__link" href={work.siteUrl} target="_blank" rel="noopener noreferrer">
            화면 보기 <span className="visually-hidden">(새 창에서 열림)</span>
            <ArrowRightIcon size={18} />
          </a>
        )}

        {work.caseUrl && (
          <a className="work-detail__link" href={work.caseUrl} target="_blank" rel="noopener noreferrer">
            케이스 스터디 보기 <span className="visually-hidden">(새 창에서 열림)</span>
            <ArrowRightIcon size={18} />
          </a>
        )}
      </div>
    </div>
  )
}

export default WorkDetail
