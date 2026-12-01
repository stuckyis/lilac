import type { Work } from '@/data/type'
import { TONE } from '@/data/const'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import WorkDetail from './WorkDetail'

/** 선택 항목(팀, 맡은 일, 성과 수치, 케이스 스터디)을 모두 채운 작업 */
const FULL_WORK: Work = {
  id: 'full',
  title: '전부 있는 작업',
  company: '회사',
  period: '2024',
  team: 'FE 1 (본인)',
  summary: '요약 한 줄',
  tasks: ['공통 컴포넌트 개발', '개발 환경 구축'],
  metrics: [
    { value: '+32%', label: '전환율 개선' },
    { value: '12만', label: '월간 사용자' },
  ],
  tags: ['React', 'TypeScript'],
  tone: TONE.LILAC,
  caseUrl: 'https://example.com/case',
  sampleUrl: '/samples/full.html',
}

/** 선택 항목을 모두 비운 작업 */
const MINIMAL_WORK: Work = {
  id: 'minimal',
  title: '최소 작업',
  company: '회사',
  period: '2024',
  summary: '요약 한 줄',
  tags: ['Vue'],
  tone: TONE.MINT,
}

describe('WorkDetail', () => {
  it('팀, 맡은 일, 성과 수치, 케이스 스터디 링크가 있으면 모두 보여줘야 합니다', () => {
    render(<WorkDetail work={FULL_WORK} />)

    // 이력서 경력 사항과 같은 "라벨: 값" 줄. 프로젝트명은 목록 제목에 있어서 상세에는 없다
    const rows = [...document.querySelectorAll('.work-detail__row')].map(row => row.textContent)
    expect(rows).toEqual(['일정:2024', '인원:FE 1 (본인)', '설명:요약 한 줄'])
    expect(
      within(screen.getByRole('list', { name: '담당 업무' }))
        .getAllByRole('listitem')
        .map(item => item.textContent),
    ).toEqual(FULL_WORK.tasks)
    expect(screen.getByText('+32%')).toBeInTheDocument()
    expect(screen.getByText('12만')).toBeInTheDocument()

    const link = screen.getByRole('link', { name: '케이스 스터디 보기 (새 창에서 열림)' })
    expect(link).toHaveAttribute('href', FULL_WORK.caseUrl)
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('샘플 화면 주소가 있으면 새 창으로 여는 "샘플 화면 보기" 링크를 보여줘야 합니다', () => {
    render(<WorkDetail work={FULL_WORK} />)

    const sample = screen.getByRole('link', { name: '샘플 화면 보기 (새 창에서 열림)' })
    expect(sample).toHaveAttribute('href', FULL_WORK.sampleUrl)
    expect(sample).toHaveAttribute('target', '_blank')
    expect(sample).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('showSample이 false면 샘플 화면 주소가 있어도 "샘플 화면 보기" 링크를 그리지 않아야 합니다', () => {
    render(<WorkDetail work={FULL_WORK} showSample={false} />)

    expect(screen.queryByRole('link', { name: '샘플 화면 보기 (새 창에서 열림)' })).not.toBeInTheDocument()
    // 케이스 스터디처럼 다른 링크는 그대로 둔다
    expect(screen.getByRole('link', { name: '케이스 스터디 보기 (새 창에서 열림)' })).toBeInTheDocument()
  })

  it('서비스 주소가 있으면 새 창으로 여는 "화면 보기" 링크를 보여줘야 합니다 (좁은 화면에서도)', () => {
    render(<WorkDetail work={{ ...MINIMAL_WORK, siteUrl: 'https://example.com/' }} showSample={false} />)

    const site = screen.getByRole('link', { name: '화면 보기 (새 창에서 열림)' })
    expect(site).toHaveAttribute('href', 'https://example.com/')
    expect(site).toHaveAttribute('target', '_blank')
    expect(site).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('대표 화면이 있으면 누르면 뷰어로 크게 보고, 추가 화면은 대표 화면 다음에 넘겨 봐야 합니다', () => {
    render(<WorkDetail work={{ ...MINIMAL_WORK, imageUrl: '/thumb.webp', images: ['/a.webp', '/b.webp'] }} />)

    fireEvent.click(screen.getByRole('button', { name: '최소 작업 화면 크게 보기 (3장)' }))

    const images = within(screen.getByRole('dialog', { name: '최소 작업 화면' })).getAllByRole('img')
    expect(images.map(img => img.getAttribute('src'))).toEqual(['/thumb.webp', '/a.webp', '/b.webp'])
  })

  it('viewerImagesOnly면 뷰어에서 대표 화면을 빼고 추가 화면만 보여줘야 합니다', () => {
    render(<WorkDetail work={{ ...MINIMAL_WORK, imageUrl: '/thumb.webp', images: ['/a.webp', '/b.webp'], viewerImagesOnly: true }} />)

    fireEvent.click(screen.getByRole('button', { name: '최소 작업 화면 크게 보기 (2장)' }))

    const images = within(screen.getByRole('dialog', { name: '최소 작업 화면' })).getAllByRole('img')
    expect(images.map(img => img.getAttribute('src'))).toEqual(['/a.webp', '/b.webp'])
  })

  it('사용 기술이 비어 있으면 기술 목록을 그리지 않아야 합니다', () => {
    render(<WorkDetail work={{ ...MINIMAL_WORK, tags: [] }} />)

    expect(screen.queryByRole('list', { name: '사용 기술' })).not.toBeInTheDocument()
  })

  it('없는 항목은 빈 칸 없이 숨겨야 합니다 (지어낸 숫자를 넣지 않아도 되게)', () => {
    const { container } = render(<WorkDetail work={MINIMAL_WORK} />)

    // 인원이 없으면 인원 줄을, 담당 업무가 없으면 "담당 업무:"와 목록을 그리지 않는다
    const rows = [...container.querySelectorAll('.work-detail__row')].map(row => row.textContent)
    expect(rows).toEqual(['일정:2024', '설명:요약 한 줄'])
    expect(screen.queryByRole('list', { name: '담당 업무' })).not.toBeInTheDocument()
    expect(screen.queryByText('담당 업무:')).not.toBeInTheDocument()
    expect(container.querySelector('.work-detail__metrics')).toBeNull()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
