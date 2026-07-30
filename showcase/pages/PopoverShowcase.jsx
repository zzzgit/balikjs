import { Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription } from '../../src/Popover/Popover.jsx'
import { Button } from '../../src/Button/Button.jsx'
import { Settings, LogOut, User } from 'lucide-solid'
import '../../src/styles/index.css'

export function PopoverShowcase() {
  return (
    <div>
      <h1>Popover </h1>
      <p>
        Click-triggered floating panel. Built on Ark UI <code>Popover</code>.
        Access <strong>Popover.Original</strong> for full Ark UI part composition.
      </p>

      <h2>Basic</h2>
      <div style={{ display: 'flex', gap: '12px', padding: '20px 0' }}>
        <Popover>
          <PopoverTrigger>
            <Button size="sm">Open Popover</Button>
          </PopoverTrigger>
          <PopoverContent>
            <PopoverTitle>Account</PopoverTitle>
            <PopoverDescription>Manage your settings and preferences.</PopoverDescription>
          </PopoverContent>
        </Popover>
      </div>

      <h2>With Actions</h2>
      <div style={{ display: 'flex', gap: '12px', padding: '20px 0 120px' }}>
        <Popover>
          <PopoverTrigger>
            <Button size="sm">Menu</Button>
          </PopoverTrigger>
          <PopoverContent>
            <div style={{ display: 'flex', 'flex-direction': 'column', gap: '4px', 'min-width': '160px' }}>
              {[
                { icon: <User size={16} />, label: 'Profile' },
                { icon: <Settings size={16} />, label: 'Settings' },
                { icon: <LogOut size={16} />, label: 'Sign out' },
              ].map((item) => (
                <button
                  type="button"
                  style={{
                    display: 'flex',
                    'align-items': 'center',
                    gap: '8px',
                    padding: '8px 12px',
                    border: 'none',
                    background: 'transparent',
                    color: 'var(--b-fg)',
                    'font-size': '14px',
                    'font-family': 'inherit',
                    cursor: 'pointer',
                    'border-radius': '6px',
                  }}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  )
}
