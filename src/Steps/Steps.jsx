import { splitProps, mergeProps, createContext, useContext, createSignal, onMount, onCleanup } from 'solid-js'
import { Steps as ArkSteps, useStepsItemContext } from '@ark-ui/solid'
import { Check } from 'lucide-solid'
import { Button } from '../Button/Button.jsx'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Steps.module.css'

const DEFAULT_PROPS = {
  vertical: false,
}

const StepsContext = createContext()

function StepIndicatorContent() {
  const itemCtx = useStepsItemContext()
  const state = itemCtx()

  return state.completed
    ? <Check size={14} aria-hidden="true" />
    : <span>{state.index + 1}</span>
}

function StepsRoot(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children', 'vertical', 'defaultStep', 'count'],
  )
  const [inferredCount, setInferredCount] = createSignal(0)
  const register = () => setInferredCount((n) => n + 1)
  const unregister = () => setInferredCount((n) => Math.max(0, n - 1))
  const count = () => local.count ?? inferredCount()

  return (
    <StepsContext.Provider value={{ register, unregister }}>
      <ArkSteps.Root
        {...rest}
        count={count()}
        class={cn(bem('balik-steps'), styles.root, local.vertical && styles.vertical, local.class)}
      >
        {local.children}
      </ArkSteps.Root>
    </StepsContext.Provider>
  )
}

function StepsList(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])
  return (
    <ArkSteps.List {...rest} class={cn(styles.list, local.class)}>
      {local.children}
    </ArkSteps.List>
  )
}

function StepsItem(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])
  const steps = useContext(StepsContext)

  onMount(() => steps?.register())
  onCleanup(() => steps?.unregister())

  return (
    <ArkSteps.Item {...rest} class={cn(styles.item, local.class)}>
      {local.children}
    </ArkSteps.Item>
  )
}

function StepsTrigger(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkSteps.Trigger {...rest} class={cn(styles.itemTrigger, local.class)}>
      {local.children || (
        <>
          <StepsIndicator />
          <StepsTitle />
        </>
      )}
    </ArkSteps.Trigger>
  )
}

function StepsIndicator(props) {
  const [local, rest] = splitProps(props, ['class'])

  return (
    <ArkSteps.Indicator {...rest} class={cn(styles.indicator, local.class)}>
      <StepIndicatorContent />
    </ArkSteps.Indicator>
  )
}

function StepsTitle(props) {
  const [local, rest] = splitProps(props, ['class'])

  return (
    <span {...rest} class={cn(styles.itemTitle, local.class)}>
      {props.children}
    </span>
  )
}

function StepsSeparator(props) {
  const [local, rest] = splitProps(props, ['class'])

  return (
    <ArkSteps.Separator {...rest} class={cn(styles.separator, local.class)} />
  )
}

function StepsContent(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkSteps.Content {...rest} class={cn(styles.content, local.class)}>
      {local.children}
    </ArkSteps.Content>
  )
}

function StepsCompletedContent(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkSteps.CompletedContent {...rest} class={cn(styles.completedContent, local.class)}>
      {local.children}
    </ArkSteps.CompletedContent>
  )
}

function StepsPrevTrigger(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkSteps.PrevTrigger
      asChild={Button}
      variant="outline"
      intent="neutral"
      size="sm"
      class={cn(styles.navTrigger, local.class)}
      {...rest}
    >
      {local.children || 'Previous'}
    </ArkSteps.PrevTrigger>
  )
}

function StepsNextTrigger(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkSteps.NextTrigger
      asChild={Button}
      variant="solid"
      size="sm"
      class={cn(styles.navTrigger, local.class)}
      {...rest}
    >
      {local.children || 'Next'}
    </ArkSteps.NextTrigger>
  )
}

function StepsProgress(props) {
  const [local, rest] = splitProps(props, ['class'])

  return (
    <ArkSteps.Progress {...rest} class={cn(styles.progress, local.class)} />
  )
}

StepsRoot.Original = ArkSteps

export default StepsRoot
export {
  StepsRoot as Steps,
  StepsList,
  StepsItem,
  StepsTrigger,
  StepsIndicator,
  StepsTitle,
  StepsSeparator,
  StepsContent,
  StepsCompletedContent,
  StepsPrevTrigger,
  StepsNextTrigger,
  StepsProgress,
}
