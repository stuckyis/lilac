import { ChevronDownIcon } from '@/components/ui/Icon'
import type { ArchiveItem } from '@/data/type'
import { useId, useState } from 'react'

interface ArchiveProps {
  /** 이 회사 시절의 초기 경력 프로젝트 */
  items: ArchiveItem[]
}

/** 초기 경력 아카이브: 그 회사 칸 아래에서 버튼으로 펼치고 접는 목록 (WAI-ARIA 펼침 패턴) */
const Archive = ({ items }: ArchiveProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const listId = useId()

  return (
    <div className="career-archive">
      <button type="button" className="career-archive__toggle" aria-expanded={isOpen} aria-controls={listId} onClick={() => setIsOpen(prev => !prev)}>
        {isOpen ? '아카이브 접기' : '초기 경력 아카이브 펼치기'}{' '}
        <span className="career-archive__count" aria-hidden>
          {items.length}
        </span>
        <span className="visually-hidden">({items.length}개)</span>
        <ChevronDownIcon className="career-archive__chevron" size={18} />
      </button>

      <ul id={listId} className="career-archive__list" role="list" hidden={!isOpen}>
        {items.map(item => (
          <li key={item.name} className="career-archive__item">
            <span className="career-archive__period">{item.period}</span>{' '}
            <span>
              {item.name} <span className="career-archive__org">· {item.org}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Archive
