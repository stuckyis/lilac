import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import ScrollTopButton, { SCROLL_TOP_OFFSET } from './ScrollTopButton'

const scrollPage = (y: number) => {
  Object.defineProperty(window, 'scrollY', { value: y, configurable: true })
  act(() => {
    window.dispatchEvent(new Event('scroll'))
  })
}

const getButton = () => screen.getByRole('button', { name: '맨 위로' })

describe('ScrollTopButton', () => {
  afterEach(() => {
    scrollPage(0)
    vi.restoreAllMocks()
  })

  it('맨 위에서는 숨기고, 내려가면 보여줘야 합니다', () => {
    scrollPage(0)
    render(<ScrollTopButton />)
    expect(getButton()).not.toHaveClass('scroll-top--visible')

    scrollPage(SCROLL_TOP_OFFSET + 1)
    expect(getButton()).toHaveClass('scroll-top--visible')

    scrollPage(SCROLL_TOP_OFFSET)
    expect(getButton()).not.toHaveClass('scroll-top--visible')
  })

  it('누르면 페이지 맨 위로 올라가야 합니다', () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    scrollPage(2000)
    render(<ScrollTopButton />)

    fireEvent.click(getButton())

    expect(scrollTo).toHaveBeenCalledWith({ top: 0 })
  })
})
