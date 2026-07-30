import { createSignal } from 'solid-js'
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  TabsIndicator,
} from '../../src/Tabs/Tabs.jsx'
import '../../src/styles/index.css'

export function TabsShowcase() {
  const [first, setFirst] = createSignal('first')
  const [underline, setUnderline] = createSignal('first')
  const [disabled, setDisabled] = createSignal('enabled')

  return (
    <div>
      <h1>Tabs </h1>
      <p>
        Switch between content panels. Built on Ark UI <code>Tabs</code>. 
        Controlled via <code>value</code> + <code>onValueChange</code>, 
        keyboard navigation, and a sliding indicator.
      </p>

      <h2>Card (default)</h2>
      <p>Default <code>card</code> mode — the indicator creates a bordered frame around the active tab with rounded top corners.</p>
      <Tabs value={first()} onValueChange={(d) => setFirst(d.value)}>
        <TabsList>
          <TabsTrigger value="first">First</TabsTrigger>
          <TabsTrigger value="second">Second</TabsTrigger>
          <TabsTrigger value="third">Third</TabsTrigger>
          <TabsIndicator />
        </TabsList>
        <TabsContent value="first">
          <p style={{ margin: 0, color: 'var(--color-neutral-11)' }}>Content for the first tab.</p>
        </TabsContent>
        <TabsContent value="second">
          <p style={{ margin: 0, color: 'var(--color-neutral-11)' }}>Content for the second tab.</p>
        </TabsContent>
        <TabsContent value="third">
          <p style={{ margin: 0, color: 'var(--color-neutral-11)' }}>Content for the third tab.</p>
        </TabsContent>
      </Tabs>

      <h2>Underline</h2>
      <p>Set <code>variant="underline"</code> for the classic accent underline style.</p>
      <Tabs value={underline()} onValueChange={(d) => setUnderline(d.value)} variant="underline">
        <TabsList>
          <TabsTrigger value="first">First</TabsTrigger>
          <TabsTrigger value="second">Second</TabsTrigger>
          <TabsTrigger value="third">Third</TabsTrigger>
          <TabsIndicator />
        </TabsList>
        <TabsContent value="first">
          <p style={{ margin: 0, color: 'var(--color-neutral-11)' }}>Content for the first tab.</p>
        </TabsContent>
        <TabsContent value="second">
          <p style={{ margin: 0, color: 'var(--color-neutral-11)' }}>Content for the second tab.</p>
        </TabsContent>
        <TabsContent value="third">
          <p style={{ margin: 0, color: 'var(--color-neutral-11)' }}>Content for the third tab.</p>
        </TabsContent>
      </Tabs>

      <h2>Disabled</h2>
      <p>Individual tabs can be disabled via the <code>disabled</code> prop.</p>
      <Tabs value={disabled()} onValueChange={(d) => setDisabled(d.value)}>
        <TabsList>
          <TabsTrigger value="enabled">Active</TabsTrigger>
          <TabsTrigger value="disabled" disabled>Disabled</TabsTrigger>
          <TabsIndicator />
        </TabsList>
        <TabsContent value="enabled">
          <p style={{ margin: 0, color: 'var(--color-neutral-11)' }}>This tab is active and clickable.</p>
        </TabsContent>
        <TabsContent value="disabled">
          <p>You shouldn't see this — the tab is disabled.</p>
        </TabsContent>
      </Tabs>


    </div>
  )
}
