import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, ExpandIcon } from '@/components/ui/Icon'
import clsx from 'clsx'
import type { KeyboardEvent, MouseEvent, ReactNode } from 'react'
import { useRef, useState } from 'react'
import './styles.scss'

interface ImageViewerProps {
  /** 작업 이름. 버튼·대화상자 이름과 이미지 대체 텍스트에 쓴다 */
  title: string
  /** 볼 이미지 주소. 첫 장은 썸네일과 같은 이미지다 */
  images: string[]
  /** 썸네일 버튼에 더할 클래스 */
  className?: string
  /** 썸네일. 버튼 안에 그리므로 이미지의 alt는 비워 둔다(버튼 이름이 따로 있다) */
  children: ReactNode
}

/**
 * 썸네일 버튼과, 누르면 이미지를 잘리지 않게 화면 가득 보여주는 뷰어.
 * 기본 <dialog>를 showModal()로 열어 ESC로 닫기, 포커스 가두기, 닫은 뒤 썸네일로 포커스 되돌리기를 브라우저에 맡긴다.
 * 여러 장은 가로 스크롤 스냅으로 늘어놓아 터치 스와이프·트랙패드가 그대로 동작하고, 좌우 버튼과 ←/→ 키로도 넘긴다.
 */
const ImageViewer = ({ title, images, className, children }: ImageViewerProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  // 닫힌 대화상자 안의 이미지도 브라우저가 미리 받으므로, 열려 있을 때만 이미지를 그린다 (다시 열면 첫 장부터)
  const [isOpen, setIsOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const hasMany = images.length > 1
  const isFirst = index === 0
  const isLast = index === images.length - 1

  const open = () => {
    setIndex(0)
    setIsOpen(true)
    dialogRef.current?.showModal()
  }

  const close = () => dialogRef.current?.close()

  // 한 장 폭만큼 스크롤하면 스냅이 그 장에 맞춘다. 부드럽게 움직일지는 CSS(scroll-behavior)가 정한다 (움직임 줄이기면 바로)
  const move = (step: number) => {
    const track = trackRef.current
    track?.scrollBy({ left: step * track.clientWidth })
  }

  // 버튼·키·스와이프 모두 스크롤로 넘기므로, 지금 몇 번째인지는 스크롤 위치에서 읽는다
  const handleScroll = () => {
    const track = trackRef.current
    if (track?.clientWidth) setIndex(Math.round(track.scrollLeft / track.clientWidth))
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (!hasMany || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
    event.preventDefault()
    move(event.key === 'ArrowLeft' ? -1 : 1)
  }

  // 이미지 바깥(어두운 바탕)을 누르면 닫는다
  const handleSlideClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) close()
  }

  return (
    <>
      <button type="button" className={clsx('image-viewer-trigger', className)} aria-haspopup="dialog" onClick={open}>
        {children}
        <span className="image-viewer-trigger__badge" aria-hidden>
          <ExpandIcon size={16} />
          {hasMany && images.length}
        </span>
        <span className="visually-hidden">
          {title} 화면 크게 보기{hasMany && ` (${images.length}장)`}
        </span>
      </button>

      <dialog ref={dialogRef} className="image-viewer" aria-label={`${title} 화면`} onClose={() => setIsOpen(false)} onKeyDown={handleKeyDown}>
        <div className="image-viewer__bar">
          <p className="image-viewer__title">{title}</p>
          {hasMany && (
            <p className="image-viewer__count" aria-live="polite">
              {index + 1} / {images.length}
            </p>
          )}
          <button type="button" className="image-viewer__close" onClick={close}>
            <CloseIcon />
            <span className="visually-hidden">닫기</span>
          </button>
        </div>

        <div className="image-viewer__stage">
          <div ref={trackRef} className="image-viewer__track" onScroll={handleScroll}>
            {isOpen &&
              images.map((src, i) => (
                <div key={src} className="image-viewer__slide" onClick={handleSlideClick}>
                  <img className="image-viewer__image" src={src} alt={`${title} 화면 ${i + 1}`} decoding="async" />
                </div>
              ))}
          </div>

          {/* 끝에서도 포커스가 사라지지 않게 disabled 대신 aria-disabled를 쓴다 (끝에서 누르면 스크롤이 더 가지 않을 뿐이다) */}
          {hasMany && (
            <>
              <button type="button" className="image-viewer__nav image-viewer__nav--prev" aria-disabled={isFirst} onClick={() => move(-1)}>
                <ChevronLeftIcon size={24} />
                <span className="visually-hidden">이전 화면</span>
              </button>
              <button type="button" className="image-viewer__nav image-viewer__nav--next" aria-disabled={isLast} onClick={() => move(1)}>
                <ChevronRightIcon size={24} />
                <span className="visually-hidden">다음 화면</span>
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  )
}

export default ImageViewer
