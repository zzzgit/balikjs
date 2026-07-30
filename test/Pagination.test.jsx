import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import {
  Pagination,
  PaginationItem,
  PaginationPrevTrigger,
  PaginationNextTrigger,
  PaginationEllipsis,
} from '../src/Pagination/Pagination.jsx'

afterEach(cleanup)

describe('Pagination', () => {
  it('renders with count', () => {
    render(() => (
      <Pagination count={100} pageSize={10}>
        <PaginationPrevTrigger />
        <PaginationNextTrigger />
      </Pagination>
    ))
    const root = document.querySelector('.balik-pagination')
    expect(root).toBeTruthy()
    const prev = document.querySelector('[data-part="prev-trigger"]')
    expect(prev).toBeTruthy()
    const next = document.querySelector('[data-part="next-trigger"]')
    expect(next).toBeTruthy()
  })

  it('renders prev/next triggers', () => {
    render(() => (
      <Pagination count={50} pageSize={10}>
        <PaginationPrevTrigger />
        <PaginationNextTrigger />
      </Pagination>
    ))
    const prev = screen.getByText('Prev')
    expect(prev).toBeTruthy()
    const next = screen.getByText('Next')
    expect(next).toBeTruthy()
  })

  it('renders items', () => {
    render(() => (
      <Pagination count={80} pageSize={10}>
        <PaginationPrevTrigger />
        <PaginationItem page={1}>1</PaginationItem>
        <PaginationItem page={2}>2</PaginationItem>
        <PaginationItem page={3}>3</PaginationItem>
        <PaginationNextTrigger />
      </Pagination>
    ))
    const items = document.querySelectorAll('[data-part="item"]')
    expect(items.length).toBeGreaterThan(0)
    const firstItem = screen.getByText('1')
    expect(firstItem).toBeTruthy()
  })

  it('renders ellipsis', () => {
    render(() => (
      <Pagination count={200} pageSize={10}>
        <PaginationPrevTrigger />
        <PaginationItem page={1}>1</PaginationItem>
        <PaginationEllipsis index={1} />
        <PaginationItem page={10}>10</PaginationItem>
        <PaginationNextTrigger />
      </Pagination>
    ))
    const ellipsis = document.querySelector('[data-part="ellipsis"]')
    expect(ellipsis).toBeTruthy()
  })

  it('merges custom className', () => {
    render(() => (
      <Pagination count={30} pageSize={10} class="extra-class">
        <PaginationPrevTrigger />
        <PaginationNextTrigger />
      </Pagination>
    ))
    const root = document.querySelector('.balik-pagination')
    expect(root).toBeTruthy()
    expect(root.className).toContain('extra-class')
  })
})
