import { ARCHIVE, CAREER } from '@/data/portfolio'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Career from '.'
import { formatTenure, getTenureMonths } from './tenure'

describe('Career', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('메뉴의 #career로 이동할 수 있는 경력 영역이어야 합니다', () => {
    render(<Career />)

    expect(screen.getByRole('region', { name: /^\d+년의 경력$/ })).toHaveAttribute('id', 'career')
  })

  it('제목의 연차는 재직 기간의 합으로 계산해서 해가 지나면 저절로 늘어나야 합니다', () => {
    // 2026.12: 72 + 21 + 55 = 148개월 → 12년, 2027.08: 72 + 21 + 63 = 156개월 → 13년
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(2026, 11, 1))
    const { unmount } = render(<Career />)
    expect(screen.getByRole('heading', { level: 2, name: '12년의 경력' })).toBeInTheDocument()
    unmount()

    vi.setSystemTime(new Date(2027, 7, 1))
    render(<Career />)
    expect(screen.getByRole('heading', { level: 2, name: '13년의 경력' })).toBeInTheDocument()
  })

  it('경력을 오래된 순서의 목록으로, 회사는 제목(h3)으로 보여줘야 합니다', () => {
    const { container } = render(<Career />)

    const timeline = container.querySelector('.career__timeline') as HTMLElement
    const items = within(timeline).getAllByRole('listitem')
    expect(items).toHaveLength(CAREER.length)

    items.forEach((item, index) => {
      expect(within(item).getByRole('heading', { level: 3, name: CAREER[index].company })).toBeInTheDocument()
    })
  })

  it('회사마다 재직 기간을 보여주고, 칸 폭은 재직 개월 수에 비례해야 합니다', () => {
    const { container } = render(<Career />)

    const timeline = container.querySelector('.career__timeline') as HTMLElement
    const months = CAREER.map(item => getTenureMonths(item.start, item.end))
    within(timeline)
      .getAllByRole('listitem')
      .forEach((item, index) => expect(item).toHaveTextContent(formatTenure(months[index])))
    expect(timeline.style.getPropertyValue('--career-columns')).toBe(months.map(count => `minmax(220px, ${count}fr)`).join(' '))
  })

  it('끝난 연도가 없는 곳은 지금 다니는 곳으로 강조하고 기간 끝에 NOW를 붙여야 합니다', () => {
    const { container } = render(<Career />)

    const current = container.querySelectorAll('.career__node--current')
    const currentCount = CAREER.filter(item => !item.end).length
    expect(current).toHaveLength(currentCount)
    expect(within(current[0] as HTMLElement).getByText(/— NOW$/)).toBeInTheDocument()
  })

  it('아카이브 버튼으로 초기 경력 목록을 펼치고 접을 수 있어야 합니다', async () => {
    const user = userEvent.setup()
    render(<Career />)

    const toggle = screen.getByRole('button', { name: `초기 경력 아카이브 펼치기 (${ARCHIVE.length}개)` })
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
