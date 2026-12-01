import { ArrowUpIcon } from '@/components/ui/Icon'
import useScrolled from '@/hooks/useScrolled'
import clsx from 'clsx'

/** 이만큼(px) 내려가면 버튼을 보여준다. 첫 화면을 벗어날 즈음이다 */
export const SCROLL_TOP_OFFSET = 600

/**
 * 페이지를 내려가면 오른쪽 아래에 떠오르는 "맨 위로" 버튼.
 * 부드럽게 올라갈지는 html의 scroll-behavior가 정한다 (움직임 줄이기면 바로 이동).
 * 숨길 때는 visibility로 감춰서 탭 순서와 스크린리더에서도 빠진다.
 */
const ScrollTopButton = () => {
  const isVisible = useScrolled(SCROLL_TOP_OFFSET)

  return (
    <button type="button" className={clsx('scroll-top', isVisible && 'scroll-top--visible')} onClick={() => window.scrollTo({ top: 0 })}>
      <ArrowUpIcon size={22} />
      <span className="visually-hidden">맨 위로</span>
    </button>
  )
}

export default ScrollTopButton
