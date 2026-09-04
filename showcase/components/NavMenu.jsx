import { For } from 'solid-js'
import { A, useLocation } from '@solidjs/router'

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { path: '/', label: 'Overview' },
    ],
  },
  {
    label: 'Form Controls',
    items: [
      { path: '/button', label: 'Button' },
      { path: '/input', label: 'Input' },
      { path: '/money-input', label: 'MoneyInput' },
      { path: '/phone-input', label: 'PhoneInput' },
      { path: '/textarea', label: 'Textarea' },
      { path: '/select', label: 'Select (ark)' },
      { path: '/select-pc', label: 'SelectPc (ark)' },
      { path: '/checkbox', label: 'Checkbox (ark)' },
      { path: '/radio', label: 'Radio (ark)' },
      { path: '/switch', label: 'Switch (ark)' },
      { path: '/slider', label: 'Slider (ark)' },
      { path: '/search-input', label: 'SearchInput' },
      { path: '/date-picker', label: 'DatePicker (ark)' },
      { path: '/picker', label: 'Picker' },
      { path: '/pin-input', label: 'PinInput (ark)' },
      { path: '/file-upload', label: 'FileUpload (ark)' },
      { path: '/signature-pad', label: 'SignaturePad (ark)' },
      { path: '/toggle', label: 'Toggle (ark)' },
    ],
  },
  {
    label: 'Selection',
    items: [
      { path: '/rating-group', label: 'RatingGroup (ark)' },
      { path: '/toggle-group', label: 'ToggleGroup (ark)' },
      { path: '/filter-group', label: 'FilterGroup' },
    ],
  },
  {
    label: 'Form Structure',
    items: [
      { path: '/field', label: 'Field (ark)' },
      { path: '/fieldset', label: 'Fieldset (ark)' },
    ],
  },
  {
    label: 'Data Display',
    items: [
      { path: '/avatar', label: 'Avatar' },
      { path: '/badge', label: 'Badge' },
      { path: '/tag', label: 'Tag' },
      { path: '/qr-code', label: 'QrCode (ark)' },
      { path: '/divider', label: 'Divider' },
      { path: '/empty', label: 'Empty' },
      { path: '/skeleton', label: 'Skeleton' },
      { path: '/spinner', label: 'Spinner' },
      { path: '/progress', label: 'Progress (ark)' },
    ],
  },
  {
    label: 'Feedback',
    items: [
      { path: '/alert', label: 'Alert' },
      { path: '/toast', label: 'Toast' },
      { path: '/dialog-sheet', label: 'Dialog (sheet)' },
      { path: '/dialog-modal', label: 'Dialog (modal)' },
      { path: '/confirm', label: 'Confirm' },
      { path: '/popover', label: 'Popover (ark)' },
      { path: '/tooltip', label: 'Tooltip (ark)' },
    ],
  },
  {
    label: 'Navigation',
    items: [
      { path: '/tabs', label: 'Tabs (ark)' },
      { path: '/steps', label: 'Steps (ark)' },
      { path: '/pagination', label: 'Pagination (ark)' },
      { path: '/bottom-navigation', label: 'BottomNavigation' },
      { path: '/bottom-sheet', label: 'BottomSheet' },
      { path: '/drawer', label: 'Drawer' },
    ],
  },
  {
    label: 'Layout',
    items: [
      { path: '/card', label: 'Card' },
      { path: '/sticky-header', label: 'StickyHeader' },
      { path: '/safe-area', label: 'SafeArea' },
      { path: '/back-to-top', label: 'BackToTop' },
    ],
  },
  {
    label: 'Utilities',
    items: [
      { path: '/clipboard', label: 'Clipboard' },
      { path: '/close-button', label: 'CloseButton' },
      { path: '/link', label: 'Link' },
    ],
  },
]

export function NavMenu(props) {
  const location = useLocation()

  return (
    <div class="showcase-nav">
      <For each={NAV_GROUPS}>
        {(group) => (
          <div class="showcase-nav-group">
            <h3 class="showcase-nav-group-title">{group.label}</h3>
            <For each={group.items}>
              {(item) => (
                <A
                  href={item.path}
                  classList={{ active: location.pathname === item.path }}
                  onClick={props.onClick}
                >
                  {item.label}
                </A>
              )}
            </For>
          </div>
        )}
      </For>
    </div>
  )
}
