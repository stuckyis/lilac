import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import ImageViewer from '.'

const IMAGES = ['/a.webp', '/b.webp', '/c.webp']
const SLIDE_WIDTH = 1000

const renderViewer = (images = IMAGES) =>
  render(
    <ImageViewer title="작업" images={images}>
      <img src={images[0]} alt="" />
    </ImageViewer>,
  )

const open = () => {
  fireEvent.click(screen.getByRole('button', { name: /작업 화면 크게 보기/ }))
  return screen.getByRole('dialog', { name: '작업 화면' })
}

describe('ImageViewer', () => {
  // jsdom에는 레이아웃과 scrollBy가 없다. 한 장 폭을 정하고, scrollBy가 스크롤 위치를 옮긴 뒤 scroll 이벤트를 내도록 흉내 낸다
  beforeAll(() => {
    Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, get: () => SLIDE_WIDTH })
    Element.prototype.scrollBy = function (this: Element, options?: ScrollToOptions | number) {
      const left = typeof options === 'object' ? (options.left ?? 0) : 0
      this.scrollLeft = Math.min(Math.max(this.scrollLeft + left, 0), SLIDE_WIDTH * (this.children.length - 1))
      this.dispatchEvent(new Event('scroll'))
    }
  })

  afterAll(() => {
    Reflect.deleteProperty(HTMLElement.prototype, 'clientWidth')
    delete (Element.prototype as Partial<Element>).scrollBy
  })

  it('썸네일 버튼을 누르면 뷰어가 열리고 첫 장부터 보여야 합니다', () => {
    renderViewer()
    expect(screen.getByRole('button', { name: '작업 화면 크게 보기 (3장)' })).toHaveAttribute('aria-haspopup', 'dialog')
    // 닫혀 있을 때는 이미지를 그리지 않는다
    expect(screen.queryByRole('img', { name: /작업 화면/ })).not.toBeInTheDocument()

    const dialog = open()

    expect(
      within(dialog)
        .getAllByRole('img')
        .map(img => img.getAttribute('src')),
    ).toEqual(IMAGES)
    expect(within(dialog).getByText('1 / 3')).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: '이전 화면' })).toHaveAttribute('aria-disabled', 'true')
    expect(within(dialog).getByRole('button', { name: '다음 화면' })).toHaveAttribute('aria-disabled', 'false')
  })

  it('다음·이전 버튼과 ←/→ 키로 넘기고, 끝에서는 더 넘어가지 않아야 합니다', () => {
    renderViewer()
    const dialog = open()
    const next = within(dialog).getByRole('button', { name: '다음 화면' })
    const prev = within(dialog).getByRole('button', { name: '이전 화면' })

    fireEvent.click(next)
    expect(within(dialog).getByText('2 / 3')).toBeInTheDocument()
    expect(prev).toHaveAttribute('aria-disabled', 'false')

    fireEvent.keyDown(dialog, { key: 'ArrowRight' })
    expect(within(dialog).getByText('3 / 3')).toBeInTheDocument()
    expect(next).toHaveAttribute('aria-disabled', 'true')

    fireEvent.click(next)
    expect(within(dialog).getByText('3 / 3')).toBeInTheDocument()

    fireEvent.keyDown(dialog, { key: 'ArrowLeft' })
    fireEvent.click(prev)
    expect(within(dialog).getByText('1 / 3')).toBeInTheDocument()
  })

  it('닫기 버튼과 이미지 바깥을 누르면 닫히고, 이미지를 누르면 닫히지 않아야 합니다', () => {
    renderViewer()
    let dialog = open()

    fireEvent.click(within(dialog).getAllByRole('img')[0])
    expect(dialog).toHaveAttribute('open')

    fireEvent.click(within(dialog).getAllByRole('img')[0].parentElement!)
    expect(dialog).not.toHaveAttribute('open')

    dialog = open()
    fireEvent.click(within(dialog).getByRole('button', { name: '닫기' }))
    expect(dialog).not.toHaveAttribute('open')
    expect(screen.queryByRole('img', { name: /작업 화면/ })).not.toBeInTheDocument()
  })

  it('다시 열면 첫 장부터 보여야 합니다', () => {
    renderViewer()
    let dialog = open()
    fireEvent.click(within(dialog).getByRole('button', { name: '다음 화면' }))
    fireEvent.click(within(dialog).getByRole('button', { name: '닫기' }))

    dialog = open()

    expect(within(dialog).getByText('1 / 3')).toBeInTheDocument()
  })

  it('이미지가 한 장이면 넘기기 버튼과 장 수를 보여주지 않아야 합니다', () => {
    renderViewer(['/a.webp'])
    expect(screen.getByRole('button', { name: '작업 화면 크게 보기' })).toBeInTheDocument()

    const dialog = open()

    expect(within(dialog).getAllByRole('img')).toHaveLength(1)
    expect(within(dialog).queryByRole('button', { name: '다음 화면' })).not.toBeInTheDocument()
    expect(within(dialog).queryByRole('button', { name: '이전 화면' })).not.toBeInTheDocument()
    expect(within(dialog).queryByText('1 / 1')).not.toBeInTheDocument()
  })
})
