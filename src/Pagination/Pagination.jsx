import { splitProps } from 'solid-js'
import { Pagination as ArkPagination } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Pagination.module.css'

function PaginationRoot(props) {
  const [local, rest] = splitProps(props, ['class', 'children', 'defaultPage'])
  return <ArkPagination.Root {...rest} class={cn(bem('balik-pagination'), styles.root, local.class)}>{local.children}</ArkPagination.Root>
}

function PaginationItem(props) {
  const [local, rest] = splitProps(props, ['class', 'page'])
  return (
    <ArkPagination.Item
      {...rest}
      value={local.page}
      class={cn(styles.item, local.class)}
    />
  )
}

function PaginationPrevTrigger(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])
  return <ArkPagination.PrevTrigger {...rest} class={cn(styles.item, local.class)}>{local.children || 'Prev'}</ArkPagination.PrevTrigger>
}

function PaginationNextTrigger(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])
  return <ArkPagination.NextTrigger {...rest} class={cn(styles.item, local.class)}>{local.children || 'Next'}</ArkPagination.NextTrigger>
}

function PaginationEllipsis(props) {
  const [local, rest] = splitProps(props, ['class'])
  return <ArkPagination.Ellipsis {...rest} class={cn(styles.ellipsis, local.class)}>...</ArkPagination.Ellipsis>
}

PaginationRoot.Original = ArkPagination

export default PaginationRoot
export {
  PaginationRoot as Pagination,
  PaginationItem,
  PaginationPrevTrigger,
  PaginationNextTrigger,
  PaginationEllipsis,
}
