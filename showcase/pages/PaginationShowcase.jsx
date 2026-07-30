import { createSignal } from 'solid-js'
import { Pagination, PaginationItem, PaginationPrevTrigger, PaginationNextTrigger } from '../../src/Pagination/Pagination.jsx'
import { For } from 'solid-js'
import '../../src/styles/index.css'

// Controlled-only demo wrapper (docs/component-anatomy.md).
function DemoPagination(props) {
  const [page, setPage] = createSignal(props.page ?? 1)
  return (
    <Pagination
      {...props}
      page={page()}
      onPageChange={(d) => setPage(d.page)}
    />
  )
}

export function PaginationShowcase() {
  const [page, setPage] = createSignal(1)

  return (
    <div>
      <h1>Pagination</h1>
      <p>
        Navigate between pages of content. Supports <strong>pageSize</strong>,
        <strong>siblingCount</strong>, and ellipsis display.
      </p>

      <h2>Default (10 pages)</h2>
      <p>Standard pagination with prev/next and page numbers.</p>
      <div class="showcase-demo-row" style={{ 'max-width': '350px', 'overflow-x': 'auto' }}>
        <DemoPagination count={10} pageSize={1}>
          <PaginationPrevTrigger />
          <For each={Array(10)}>
            {(_, i) => <PaginationItem page={i() + 1}>{i() + 1}</PaginationItem>}
          </For>
          <PaginationNextTrigger />
        </DemoPagination>
      </div>

      <h2>Controlled</h2>
      <p>Programmatic page tracking.</p>
      <div class="showcase-demo-col" style={{ gap: '12px', 'max-width': '350px', 'overflow-x': 'auto' }}>
        <Pagination
          count={10}
          pageSize={1}
          page={page()}
          onPageChange={(d) => setPage(d.page)}
        >
          <PaginationPrevTrigger />
          <For each={Array(10)}>
            {(_, i) => <PaginationItem page={i() + 1}>{i() + 1}</PaginationItem>}
          </For>
          <PaginationNextTrigger />
        </Pagination>
        <p style={{ 'font-size': '13px', color: 'var(--color-neutral-9)' }}>
          Current page: <strong>{page()}</strong>
        </p>
      </div>

      <h2>Large Count</h2>
      <p>50 pages shows ellipsis automatically.</p>
      <div class="showcase-demo-row" style={{ 'max-width': '350px', 'overflow-x': 'auto' }}>
        <DemoPagination count={50} pageSize={1} page={25}>
          <PaginationPrevTrigger />
          <For each={Array(50)}>
            {(_, i) => <PaginationItem page={i() + 1}>{i() + 1}</PaginationItem>}
          </For>
          <PaginationNextTrigger />
        </DemoPagination>
      </div>

      <h2>Sizes</h2>
      <p>Compact to full-size pagination.</p>

      <h3 class="showcase-demo-label">Default</h3>
      <div class="showcase-demo-row" style={{ 'max-width': '350px', 'overflow-x': 'auto' }}>
        <DemoPagination count={5} pageSize={1} page={3}>
          <PaginationPrevTrigger />
          <For each={Array(5)}>
            {(_, i) => <PaginationItem page={i() + 1}>{i() + 1}</PaginationItem>}
          </For>
          <PaginationNextTrigger />
        </DemoPagination>
      </div>

      <h3 class="showcase-demo-label">Compact (Prev/Next only)</h3>
      <div class="showcase-demo-row">
        <DemoPagination count={10} pageSize={1}>
          <PaginationPrevTrigger />
          <PaginationNextTrigger />
        </DemoPagination>
      </div>
    </div>
  )
}
