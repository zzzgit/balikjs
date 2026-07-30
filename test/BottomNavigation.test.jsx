import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@solidjs/testing-library'
import { createSignal } from 'solid-js'
import { BottomNavigation, BottomNavigationItem } from '../src/BottomNavigation/BottomNavigation.jsx'

afterEach(cleanup)

describe('BottomNavigationItem', () => {
  it('renders label', () => {
    render(() => (
      <BottomNavigation>
        <BottomNavigationItem icon={<span>icon</span>} label="Home" />
      </BottomNavigation>
    ))
    const item = screen.getByRole('button')
    expect(item).toBeTruthy()
    expect(item.textContent).toBe('iconHome')
  })

  it('renders href as anchor', () => {
    render(() => (
      <BottomNavigation>
        <BottomNavigationItem icon={<span>icon</span>} label="Home" href="/home" />
      </BottomNavigation>
    ))
    const item = screen.getByRole('link')
    expect(item).toBeTruthy()
    expect(item.getAttribute('href')).toBe('/home')
  })

  it('marks active item with data-active', () => {
    render(() => (
      <BottomNavigation>
        <BottomNavigationItem icon={<span>icon</span>} label="Home" active />
      </BottomNavigation>
    ))
    const item = screen.getByRole('button')
    expect(item.hasAttribute('data-active')).toBe(true)
  })

  it('does not mark inactive item with data-active', () => {
    render(() => (
      <BottomNavigation>
        <BottomNavigationItem icon={<span>icon</span>} label="Home" />
      </BottomNavigation>
    ))
    const item = screen.getByRole('button')
    expect(item.hasAttribute('data-active')).toBe(false)
  })

  it('renders activeIcon when active', () => {
    render(() => (
      <BottomNavigation>
        <BottomNavigationItem
          icon={<span>outline</span>}
          activeIcon={<span>filled</span>}
          label="Home"
          active
        />
      </BottomNavigation>
    ))
    const item = screen.getByRole('button')
    expect(item.textContent).toBe('filledHome')
  })

  it('renders plain icon when active but no activeIcon given', () => {
    render(() => (
      <BottomNavigation>
        <BottomNavigationItem icon={<span>outline</span>} label="Home" active />
      </BottomNavigation>
    ))
    const item = screen.getByRole('button')
    expect(item.textContent).toBe('outlineHome')
  })

  it('switches icon reactively when active state changes', () => {
    const Example = () => {
      const [active, setActive] = createSignal(false)
      return (
        <BottomNavigation>
          <BottomNavigationItem
            icon={<span>outline</span>}
            activeIcon={<span>filled</span>}
            label="Home"
            active={active()}
            onClick={() => setActive((v) => !v)}
          />
        </BottomNavigation>
      )
    }

    render(() => <Example />)
    const item = screen.getByRole('button')
    expect(item.textContent).toBe('outlineHome')
    fireEvent.click(item)
    expect(item.textContent).toBe('filledHome')
  })
})
