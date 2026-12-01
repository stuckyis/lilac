import { MORE_WORKS, WORKS } from '@/data/portfolio'
import { mockScreenWidth } from '@/test/matchMedia'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Work from '.'

const getTabs = () => within(screen.getByRole('tablist', { name: '대표 작업' })).getAllByRole('tab')
const getPanel = () => screen.getByRole('tabpanel')
/** 아코디언 제목 버튼 (펼침 상태를 가진 버튼) */
const getAccordionButtons = () => screen.getAllByRole('button').filter(button => button.hasAttribute('aria-expanded'))
/** 펼친 상세 영역 (접힌 영역은 hidden이라 찾지 않는다). 대표 작업 섹션 자체도 영역이라 뺀다 */
const getOpenPanels = () => screen.queryAllByRole('region').filter(region => region.id !== 'work')

describe('Work', () => {
  it('메뉴의 #work로 이동할 수 있는 "대표 작업" 영역이어야 합니다', () => {
    render(<Work />)

    const section = screen.getByRole('region', { name: '대표 작업' })
    expect(section).toHaveAttribute('id', 'work')
  })

  it('작업 목록은 탭이고, 처음에는 첫 작업이 선택되어 미리보기에 보여야 합니다', () => {
    render(<Work />)

    const tabs = getTabs()
    expect(tabs).toHaveLength(WORKS.length)
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')
    expect(tabs[0]).toHaveAttribute('tabindex', '0')
    expect(tabs[1]).toHaveAttribute('tabindex', '-1')

    const panel = getPanel()
    expect(panel).toHaveAttribute('aria-labelledby', tabs[0].id)
    expect(within(panel).getByText(WORKS[0].summary)).toBeInTheDocument()
    // 담당 업무·기술 목록은 내용이 있을 때만 있다 (아직 받지 못한 작업은 비어 있을 수 있다)
    const countItems = (name: string) => {
      const list = within(panel).queryByRole('list', { name })
      return list ? within(list).getAllByRole('listitem').length : 0
    }
    expect(countItems('담당 업무')).toBe(WORKS[0].tasks?.length ?? 0)
    expect(countItems('사용 기술')).toBe(WORKS[0].tags.length)
    // 대표 화면은 눌러서 뷰어로 크게 본다. 추가 화면이 있으면 장 수를 함께 읽는다
    const imageCount = 1 + (WORKS[0].images?.length ?? 0)
    const viewerName = `${WORKS[0].title} 화면 크게 보기${imageCount > 1 ? ` (${imageCount}장)` : ''}`
    expect(within(panel).getByRole('button', { name: viewerName })).toHaveAttribute('aria-haspopup', 'dialog')
  })

  it('PC 화면(탭)에서는 샘플 화면이 있는 작업에 "샘플 화면 보기" 링크를 보여줘야 합니다', async () => {
    const user = userEvent.setup()
    render(<Work />)
    const index = WORKS.findIndex(work => work.sampleUrl)

    await user.hover(getTabs()[index])

    expect(within(getPanel()).getByRole('link', { name: '샘플 화면 보기 (새 창에서 열림)' })).toHaveAttribute('href', WORKS[index].sampleUrl)
  })

  it('제목에 마우스를 올리면 바로 그 작업이 미리보기에 보여야 합니다', async () => {
    const user = userEvent.setup()
    render(<Work />)

    await user.hover(within(getTabs()[2]).getByText(WORKS[2].title))

    expect(getTabs()[2]).toHaveAttribute('aria-selected', 'true')
    expect(getPanel()).toHaveAttribute('aria-labelledby', getTabs()[2].id)
  })

  it('제목 밖(줄의 회사명 쪽)에 마우스를 올리면 작업이 바뀌지 않아야 합니다', async () => {
    const user = userEvent.setup()
    render(<Work />)

    await user.hover(getTabs()[2])
    await user.hover(within(getTabs()[3]).getByText(WORKS[3].company))

    expect(getTabs()[0]).toHaveAttribute('aria-selected', 'true')
  })

  it('방향키와 Home·End로 고를 수 있고, 끝에서는 반대쪽으로 돌아야 합니다', async () => {
    const user = userEvent.setup()
    render(<Work />)
    const last = WORKS.length - 1

    await user.click(getTabs()[0])
    await user.keyboard('{ArrowDown}')
    expect(getTabs()[1]).toHaveAttribute('aria-selected', 'true')
    expect(getTabs()[1]).toHaveFocus()

    await user.keyboard('{End}')
    expect(getTabs()[last]).toHaveAttribute('aria-selected', 'true')

    await user.keyboard('{ArrowDown}')
    expect(getTabs()[0]).toHaveAttribute('aria-selected', 'true')

    await user.keyboard('{ArrowUp}')
    expect(getTabs()[last]).toHaveAttribute('aria-selected', 'true')

    await user.keyboard('{Home}')
    expect(getTabs()[0]).toHaveAttribute('aria-selected', 'true')
    expect(getTabs()[0]).toHaveFocus()
  })

  it('그 밖의 작업 카드를 보여줘야 합니다', () => {
    render(<Work />)

    expect(screen.getByRole('heading', { level: 3, name: '그 밖의 작업' })).toBeInTheDocument()
    MORE_WORKS.forEach(work => {
      // 뷰어 제목에도 같은 글자가 있어서 카드 제목(strong)만 찾는다
      const title = screen.getByText(work.title, { selector: 'strong' })
      // 주소가 있는 카드만 링크다
      if (work.url) expect(title.closest('a')).toHaveAttribute('href', work.url)
      else expect(title.closest('a')).toBeNull()
      // 링크가 아닌 카드는 썸네일을 눌러 뷰어로 크게 본다 (링크 안에는 버튼을 둘 수 없다)
      const viewer = screen.queryByRole('button', { name: name => name.startsWith(`${work.title} 화면 크게 보기`) })
      if (work.imageUrl && !work.url) expect(viewer).toBeInTheDocument()
      else expect(viewer).toBeNull()
    })
  })
})

describe('Work (1024px 미만)', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('목록이 아코디언으로 바뀌고, 처음에는 첫 작업만 펼쳐져 있어야 합니다', () => {
    mockScreenWidth(390)
    render(<Work />)

    expect(screen.queryByRole('tablist')).not.toBeInTheDocument()
    expect(screen.getByText('프로젝트명을 눌러 상세 내용을 확인해 보세요')).toBeInTheDocument()

    const buttons = getAccordionButtons()
    expect(buttons).toHaveLength(WORKS.length)
    // 제목 버튼은 h3 안에 있어 제목 목록으로도 훑을 수 있다
    buttons.forEach(button => expect(button.closest('h3')).not.toBeNull())
    expect(buttons.map(button => button.getAttribute('aria-expanded'))).toEqual(WORKS.map((_, index) => String(index === 0)))

    const [panel] = getOpenPanels()
    expect(getOpenPanels()).toHaveLength(1)
    expect(buttons[0]).toHaveAttribute('aria-controls', panel.id)
    expect(within(panel).getByText(WORKS[0].summary)).toBeInTheDocument()
    // 아코디언 상세도 PC와 같은 이력서 형식이다. 화면 글자는 줄바꿈 없는 공백도 일반 공백으로 읽혀서 맞춰 비교한다
    const rows = [...panel.querySelectorAll('.work-detail__row')].map(row => row.textContent?.replace(/\s+/g, ' '))
    expect(rows[0]).toBe(`일정:${WORKS[0].period}`)
    // 제목 줄에는 회사만 있고 일정은 상세에만 있다
    expect(buttons[0]).toHaveTextContent(WORKS[0].company)
    expect(buttons[0]).not.toHaveTextContent(WORKS[0].period)
  })

  it('샘플 화면은 PC용이라, 샘플이 있는 작업을 펼쳐도 "샘플 화면 보기" 링크가 없어야 합니다', async () => {
    const user = userEvent.setup()
    mockScreenWidth(390)
    render(<Work />)
    const index = WORKS.findIndex(work => work.sampleUrl)

    if (getAccordionButtons()[index].getAttribute('aria-expanded') !== 'true') await user.click(getAccordionButtons()[index])

    const [panel] = getOpenPanels()
    expect(within(panel).getByText(WORKS[index].summary)).toBeInTheDocument()
    expect(within(panel).queryByRole('link', { name: '샘플 화면 보기 (새 창에서 열림)' })).not.toBeInTheDocument()
  })

  it('다른 제목을 누르면 그 작업만 펼치고, 펼친 제목을 다시 누르면 접혀야 합니다', async () => {
    const user = userEvent.setup()
    mockScreenWidth(390)
    render(<Work />)

    await user.click(getAccordionButtons()[2])
    expect(getAccordionButtons()[2]).toHaveAttribute('aria-expanded', 'true')
    expect(getAccordionButtons()[0]).toHaveAttribute('aria-expanded', 'false')
    expect(within(getOpenPanels()[0]).getByText(WORKS[2].summary)).toBeInTheDocument()

    await user.click(getAccordionButtons()[2])
    expect(getAccordionButtons().every(button => button.getAttribute('aria-expanded') === 'false')).toBe(true)
    expect(getOpenPanels()).toHaveLength(0)
  })

  it('화면 폭이 바뀌어도 고른 작업이 이어져야 합니다', async () => {
    const user = userEvent.setup()
    const { resize } = mockScreenWidth(390)
    render(<Work />)

    await user.click(getAccordionButtons()[3])
    resize(1280)
    expect(getTabs()[3]).toHaveAttribute('aria-selected', 'true')

    // 마우스 올림은 제목에서만 작업을 고른다
    await user.hover(within(getTabs()[1]).getByText(WORKS[1].title))
    resize(768)
    expect(getAccordionButtons()[1]).toHaveAttribute('aria-expanded', 'true')
  })

  it('모두 접은 채 넓은 화면이 되면 첫 작업을 보여줘야 합니다', async () => {
    const user = userEvent.setup()
    const { resize } = mockScreenWidth(390)
    render(<Work />)

    await user.click(getAccordionButtons()[0])
    resize(1440)

    expect(getTabs()[0]).toHaveAttribute('aria-selected', 'true')
  })
})
