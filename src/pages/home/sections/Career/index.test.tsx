import { ARCHIVE, CAREER } from '@/data/portfolio'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Career from '.'
import { formatTenure, getTenureMonths } from './tenure'

describe('Career', () => {
  it('메뉴의 #career로 이동할 수 있는 "경력 사항" 영역이어야 합니다', () => {
    render(<Career />)

    expect(screen.getByRole('region', { name: '경력 사항' })).toHaveAttribute('id', 'career')
  })

  it('경력을 오래된 순서의 목록으로, 회사는 제목(h3)으로 보여줘야 합니다', () => {
    const { container } = render(<Career />)

    const timeline = container.querySelector('.career__timeline') as HTMLElement
    // 타임라인 칸만 센다 (트리포스 칸 안의 아카이브 목록은 빼고)
    const items = [...timeline.querySelectorAll(':scope > li')] as HTMLElement[]
    expect(items).toHaveLength(CAREER.length)

    items.forEach((item, index) => {
      expect(within(item).getByRole('heading', { level: 3, name: CAREER[index].company })).toBeInTheDocument()
    })
  })

  it('회사마다 재직 기간을 보여줘야 합니다', () => {
    const { container } = render(<Career />)

    const timeline = container.querySelector('.career__timeline') as HTMLElement
    const nodes = timeline.querySelectorAll(':scope > li')
    CAREER.forEach((item, index) => expect(nodes[index]).toHaveTextContent(formatTenure(getTenureMonths(item.start, item.end))))
  })

  it('끝난 연도가 없는 곳은 지금 다니는 곳으로 강조하고 기간 끝에 NOW를 붙여야 합니다', () => {
    const { container } = render(<Career />)

    const current = container.querySelectorAll('.career__node--current')
    const currentCount = CAREER.filter(item => !item.end).length
    expect(current).toHaveLength(currentCount)
    expect(within(current[0] as HTMLElement).getByText(/— NOW$/)).toBeInTheDocument()
  })

  it('초기 경력 아카이브는 그 시절 회사 칸 아래에서 펼치고 접을 수 있어야 합니다', async () => {
    const user = userEvent.setup()
    render(<Career />)

    const toggle = screen.getByRole('button', { name: `초기 경력 아카이브 펼치기 (${ARCHIVE.length}개)` })
    // 아카이브 회사(트리포스) 칸 안에 있다
    const node = toggle.closest('.career__node') as HTMLElement
    expect(within(node).getByRole('heading', { level: 3 })).toHaveTextContent(ARCHIVE[0].org)
    const list = document.getElementById(toggle.getAttribute('aria-controls') ?? '')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(list).not.toBeVisible()

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(toggle).toHaveAccessibleName(`아카이브 접기 (${ARCHIVE.length}개)`)
    expect(list).toBeVisible()
    expect(within(list as HTMLElement).getAllByRole('listitem')).toHaveLength(ARCHIVE.length)

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(list).not.toBeVisible()
  })
})
