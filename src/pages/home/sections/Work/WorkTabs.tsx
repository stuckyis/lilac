import { WORKS } from '@/data/portfolio'
import { toOrderNumber } from '@/utils/helpers/helpers'
import { reveal } from '@/utils/reveal'
import clsx from 'clsx'
import { useRef, type KeyboardEvent } from 'react'
import WorkPreview from './WorkPreview'

const PANEL_ID = 'work-panel'
const toTabId = (workId: string) => `${workId}-tab`

interface WorkTabsProps {
  /** 고른 작업 id */
  activeId: string
  onSelect: (workId: string) => void
}

/**
 * 대표 작업 목록(세로 탭)과 미리보기(탭 패널). 1024px 이상에서 쓴다.
 * 제목 둘레에 마우스를 올리면 바로 고르고, 줄을 클릭해도 고른다. 키보드는 위·아래 방향키와 Home·End로 고른다(WAI-ARIA 탭 패턴).
 * 마우스 올림은 줄 전체가 아니라 제목(styles.scss에서 둘레를 넓힌 영역)에만 건다. 회사명 쪽에서는 바뀌지 않는다.
 */
const WorkTabs = ({ activeId, onSelect }: WorkTabsProps) => {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const activeWork = WORKS.find(work => work.id === activeId) ?? WORKS[0]

  const selectAndFocus = (index: number) => {
    onSelect(WORKS[index].id)
    tabRefs.current[index]?.focus()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = WORKS.findIndex(work => work.id === activeWork.id)
    const last = WORKS.length - 1

    // 끝에서 누르면 반대쪽 끝으로 돈다
    if (event.key === 'ArrowDown') selectAndFocus(current === last ? 0 : current + 1)
    else if (event.key === 'ArrowUp') selectAndFocus(current === 0 ? last : current - 1)
    else if (event.key === 'Home') selectAndFocus(0)
    else if (event.key === 'End') selectAndFocus(last)
    else return

    event.preventDefault()
  }

  return (
    <div ref={reveal} className="work__main">
      <div className="work__tabs" role="tablist" aria-orientation="vertical" aria-labelledby="work-title" onKeyDown={handleKeyDown}>
        {WORKS.map((work, index) => {
          const isActive = work.id === activeWork.id

          return (
            <button
              key={work.id}
              ref={element => {
                tabRefs.current[index] = element
              }}
              type="button"
              role="tab"
              id={toTabId(work.id)}
              className={clsx('work__tab', isActive && 'work__tab--active')}
              aria-selected={isActive}
              aria-controls={PANEL_ID}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onSelect(work.id)}
            >
              <span className="work__tab-no" aria-hidden>
                {toOrderNumber(index)}
              </span>
              {/* 일정은 상세의 "일정:" 줄에 있어서 제목 옆에는 회사만 둔다 */}
              <span className="work__tab-title" onMouseEnter={() => onSelect(work.id)}>
                {work.title}
              </span>{' '}
              <span className="work__tab-meta">{work.company}</span>
            </button>
          )
        })}
      </div>

      <WorkPreview id={PANEL_ID} labelledBy={toTabId(activeWork.id)} work={activeWork} />
    </div>
  )
}

export default WorkTabs
