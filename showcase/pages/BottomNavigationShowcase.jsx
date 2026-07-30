import { createSignal, For } from 'solid-js'
import { BottomNavigation, BottomNavigationItem } from '../../src/BottomNavigation/BottomNavigation.jsx'
import '../../src/styles/index.css'

const base = {
  width: '24',
  height: '24',
  viewBox: '0 0 24 24',
  stroke: 'currentColor',
  'stroke-width': 2,
  'stroke-linecap': 'round',
  'stroke-linejoin': 'round',
}

const outlineProps = { ...base, fill: 'none' }
const filledProps = { ...base, fill: 'currentColor' }

export function BottomNavigationShowcase() {
  const [active, setActive] = createSignal(0)

  const items = [
    {
      label: 'Home',
      icon: (
        <svg {...outlineProps}>
          <title>Home</title>
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
        </svg>
      ),
      activeIcon: (
        <svg {...filledProps}>
          <title>Home</title>
          <path
            fill-rule="evenodd"
            d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 12h6v9H9z"
          />
        </svg>
      ),
    },
    {
      label: 'Search',
      icon: (
        <svg {...outlineProps}>
          <title>Search</title>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      ),
      activeIcon: (
        <svg {...filledProps}>
          <title>Search</title>
          <path
            fill-rule="evenodd"
            d="M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 2.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11z"
          />
          <path d="m21 21-4.3-4.3" />
        </svg>
      ),
    },
    {
      label: 'Notifications',
      icon: (
        <svg {...outlineProps}>
          <title>Notifications</title>
          <path d="M10.268 21a2 2 0 0 0 3.464 0" />
          <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
        </svg>
      ),
      activeIcon: (
        <svg {...filledProps}>
          <title>Notifications</title>
          <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326Z" />
          <path d="M10.268 21a2 2 0 0 0 3.464 0" />
        </svg>
      ),
    },
    {
      label: 'Profile',
      icon: (
        <svg {...outlineProps}>
          <title>Profile</title>
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
      activeIcon: (
        <svg {...filledProps}>
          <title>Profile</title>
          <path d="M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm7 18v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2z" />
        </svg>
      ),
    },
  ]

  return (
    <div>
      <h1>BottomNavigation </h1>
      <p>
        Fixed bottom navigation bar with icons and labels. Compound component with{' '}
        <code>BottomNavigationItem</code> sub-component.
      </p>

      <h2>Basic</h2>
      <p>
        Active items switch to their <code>activeIcon</code> (filled). Set{' '}
        <code>--balik-nav-icon-stroke-width</code> once to thin icon strokes.
      </p>
      <div style={{ '--balik-nav-icon-stroke-width': '1', border: '1px solid var(--color-disabled-border)', 'border-radius': '8px', overflow: 'hidden', height: '160px', position: 'relative' }}>
        <BottomNavigation>
          <For each={items}>
            {(item, i) => (
              <BottomNavigationItem
                icon={item.icon}
                activeIcon={item.activeIcon}
                label={item.label}
                active={active() === i()}
                onClick={() => setActive(i())}
              />
            )}
          </For>
        </BottomNavigation>
      </div>
    </div>
  )
}
