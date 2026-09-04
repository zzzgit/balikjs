import { createSignal, lazy, onMount } from 'solid-js'
import { Router, Route } from '@solidjs/router'
import { Drawer } from '../src/Drawer/Drawer.jsx'
import { Switch } from '../src/Switch/Switch.jsx'
import { NavMenu } from './components/NavMenu.jsx'
import './App.css'

const Home = lazy(() => import('./pages/Home.jsx').then((m) => ({ default: m.Home })))
const ButtonShowcase = lazy(() => import('./pages/ButtonShowcase.jsx').then((m) => ({ default: m.ButtonShowcase })))
const InputShowcase = lazy(() => import('./pages/InputShowcase.jsx').then((m) => ({ default: m.InputShowcase })))
const MoneyInputShowcase = lazy(() => import('./pages/MoneyInputShowcase.jsx').then((m) => ({ default: m.MoneyInputShowcase })))
const PhoneInputShowcase = lazy(() => import('./pages/PhoneInputShowcase.jsx').then((m) => ({ default: m.PhoneInputShowcase })))
const TextareaShowcase = lazy(() => import('./pages/TextareaShowcase.jsx').then((m) => ({ default: m.TextareaShowcase })))
const SelectShowcase = lazy(() => import('./pages/SelectShowcase.jsx').then((m) => ({ default: m.SelectShowcase })))
const SelectPcShowcase = lazy(() => import('./pages/SelectPcShowcase.jsx').then((m) => ({ default: m.SelectPcShowcase })))
const CheckboxShowcase = lazy(() => import('./pages/CheckboxShowcase.jsx').then((m) => ({ default: m.CheckboxShowcase })))
const RadioShowcase = lazy(() => import('./pages/RadioShowcase.jsx').then((m) => ({ default: m.RadioShowcase })))
const SwitchShowcase = lazy(() => import('./pages/SwitchShowcase.jsx').then((m) => ({ default: m.SwitchShowcase })))
const ToastShowcase = lazy(() => import('./pages/ToastShowcase.jsx').then((m) => ({ default: m.ToastShowcase })))
const DialogSheetShowcase = lazy(() => import('./pages/DialogSheetShowcase.jsx').then((m) => ({ default: m.DialogSheetShowcase })))
const DialogModalShowcase = lazy(() => import('./pages/DialogModalShowcase.jsx').then((m) => ({ default: m.DialogModalShowcase })))
const ConfirmShowcase = lazy(() => import('./pages/ConfirmShowcase.jsx').then((m) => ({ default: m.ConfirmShowcase })))
const AlertShowcase = lazy(() => import('./pages/AlertShowcase.jsx').then((m) => ({ default: m.AlertShowcase })))
const TabsShowcase = lazy(() => import('./pages/TabsShowcase.jsx').then((m) => ({ default: m.TabsShowcase })))
const SkeletonShowcase = lazy(() => import('./pages/SkeletonShowcase.jsx').then((m) => ({ default: m.SkeletonShowcase })))
const DividerShowcase = lazy(() => import('./pages/DividerShowcase.jsx').then((m) => ({ default: m.DividerShowcase })))
const BadgeShowcase = lazy(() => import('./pages/BadgeShowcase.jsx').then((m) => ({ default: m.BadgeShowcase })))
const AvatarShowcase = lazy(() => import('./pages/AvatarShowcase.jsx').then((m) => ({ default: m.AvatarShowcase })))
const CloseButtonShowcase = lazy(() => import('./pages/CloseButtonShowcase.jsx').then((m) => ({ default: m.CloseButtonShowcase })))
const SearchInputShowcase = lazy(() => import('./pages/SearchInputShowcase.jsx').then((m) => ({ default: m.SearchInputShowcase })))
const ClipboardShowcase = lazy(() => import('./pages/ClipboardShowcase.jsx').then((m) => ({ default: m.ClipboardShowcase })))
const SpinnerShowcase = lazy(() => import('./pages/SpinnerShowcase.jsx').then((m) => ({ default: m.SpinnerShowcase })))
const EmptyShowcase = lazy(() => import('./pages/EmptyShowcase.jsx').then((m) => ({ default: m.EmptyShowcase })))
const TagShowcase = lazy(() => import('./pages/TagShowcase.jsx').then((m) => ({ default: m.TagShowcase })))
const BottomSheetShowcase = lazy(() => import('./pages/BottomSheetShowcase.jsx').then((m) => ({ default: m.BottomSheetShowcase })))
const CardShowcase = lazy(() => import('./pages/CardShowcase.jsx').then((m) => ({ default: m.CardShowcase })))
const SliderShowcase = lazy(() => import('./pages/SliderShowcase.jsx').then((m) => ({ default: m.SliderShowcase })))
const BottomNavigationShowcase = lazy(() => import('./pages/BottomNavigationShowcase.jsx').then((m) => ({ default: m.BottomNavigationShowcase })))
const LinkShowcase = lazy(() => import('./pages/LinkShowcase.jsx').then((m) => ({ default: m.LinkShowcase })))
const DrawerShowcase = lazy(() => import('./pages/DrawerShowcase.jsx').then((m) => ({ default: m.DrawerShowcase })))
const TooltipShowcase = lazy(() => import('./pages/TooltipShowcase.jsx').then((m) => ({ default: m.TooltipShowcase })))
const PopoverShowcase = lazy(() => import('./pages/PopoverShowcase.jsx').then((m) => ({ default: m.PopoverShowcase })))
const FabShowcase = lazy(() => import('./pages/FabShowcase.jsx').then((m) => ({ default: m.FabShowcase })))
const DatePickerShowcase = lazy(() => import('./pages/DatePickerShowcase.jsx').then((m) => ({ default: m.DatePickerShowcase })))
const PickerShowcase = lazy(() => import('./pages/PickerShowcase.jsx').then((m) => ({ default: m.PickerShowcase })))
const ToggleGroupShowcase = lazy(() => import('./pages/ToggleGroupShowcase.jsx').then((m) => ({ default: m.ToggleGroupShowcase })))
const PinInputShowcase = lazy(() => import('./pages/PinInputShowcase.jsx').then((m) => ({ default: m.PinInputShowcase })))
const FileUploadShowcase = lazy(() => import('./pages/FileUploadShowcase.jsx').then((m) => ({ default: m.FileUploadShowcase })))
const QrCodeShowcase = lazy(() => import('./pages/QrCodeShowcase.jsx').then((m) => ({ default: m.QrCodeShowcase })))
const RatingGroupShowcase = lazy(() => import('./pages/RatingGroupShowcase.jsx').then((m) => ({ default: m.RatingGroupShowcase })))
const ProgressShowcase = lazy(() => import('./pages/ProgressShowcase.jsx').then((m) => ({ default: m.ProgressShowcase })))
const PaginationShowcase = lazy(() => import('./pages/PaginationShowcase.jsx').then((m) => ({ default: m.PaginationShowcase })))
const StepsShowcase = lazy(() => import('./pages/StepsShowcase.jsx').then((m) => ({ default: m.StepsShowcase })))
const ToggleShowcase = lazy(() => import('./pages/ToggleShowcase.jsx').then((m) => ({ default: m.ToggleShowcase })))
const FieldShowcase = lazy(() => import('./pages/FieldShowcase.jsx').then((m) => ({ default: m.FieldShowcase })))
const FieldsetShowcase = lazy(() => import('./pages/FieldsetShowcase.jsx').then((m) => ({ default: m.FieldsetShowcase })))
const StickyHeaderShowcase = lazy(() => import('./pages/StickyHeaderShowcase.jsx').then((m) => ({ default: m.StickyHeaderShowcase })))
const SafeAreaShowcase = lazy(() => import('./pages/SafeAreaShowcase.jsx').then((m) => ({ default: m.SafeAreaShowcase })))
const BackToTopShowcase = lazy(() => import('./pages/BackToTopShowcase.jsx').then((m) => ({ default: m.BackToTopShowcase })))
const FilterGroupShowcase = lazy(() => import('./pages/FilterGroupShowcase.jsx').then((m) => ({ default: m.FilterGroupShowcase })))
const SignaturePadShowcase = lazy(() => import('./pages/SignaturePadShowcase.jsx').then((m) => ({ default: m.SignaturePadShowcase })))

function Layout(props) {
  const [menuOpen, setMenuOpen] = createSignal(false)
  const [dark, setDark] = createSignal(false)

  onMount(() => {
    setDark(document.documentElement.classList.contains('dark'))
  })

  const toggleDark = (checked) => {
    setDark(checked)
    document.documentElement.classList.toggle('dark', checked)
  }

  return (
    <div class="showcase-app">
      <header class="showcase-topbar">
        <span class="showcase-logo">Balik UI</span>
        <div class="showcase-topbar-right">
          <div class="showcase-dark-toggle">
            <span class="showcase-dark-label">Dark</span>
            <Switch
              size="sm"
              checked={dark()}
              onCheckedChange={(e) => toggleDark(e.checked)}
            />
          </div>
          <button
            type="button"
            class="showcase-menu-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span class="showcase-hamburger" classList={{ open: menuOpen() }} />
          </button>
        </div>
      </header>

      <Drawer
        open={menuOpen()}
        onOpenChange={setMenuOpen}
        side="right"
        title="Components"
      >
        <NavMenu onClick={() => setMenuOpen(false)} />
      </Drawer>

      <main class="showcase-content">{props.children}</main>
    </div>
  )
}

export function App() {
  return (
    <Router>
      <Route component={Layout}>
        <Route path="/" component={Home} />
        <Route path="/button" component={ButtonShowcase} />
        <Route path="/input" component={InputShowcase} />
        <Route path="/money-input" component={MoneyInputShowcase} />
        <Route path="/phone-input" component={PhoneInputShowcase} />
        <Route path="/textarea" component={TextareaShowcase} />
        <Route path="/select" component={SelectShowcase} />
        <Route path="/select-pc" component={SelectPcShowcase} />
        <Route path="/checkbox" component={CheckboxShowcase} />
        <Route path="/radio" component={RadioShowcase} />
        <Route path="/switch" component={SwitchShowcase} />
        <Route path="/toast" component={ToastShowcase} />
        <Route path="/dialog-sheet" component={DialogSheetShowcase} />
        <Route path="/dialog-modal" component={DialogModalShowcase} />
        <Route path="/confirm" component={ConfirmShowcase} />
        <Route path="/alert" component={AlertShowcase} />
        <Route path="/tabs" component={TabsShowcase} />
        <Route path="/skeleton" component={SkeletonShowcase} />
        <Route path="/divider" component={DividerShowcase} />
        <Route path="/badge" component={BadgeShowcase} />
        <Route path="/avatar" component={AvatarShowcase} />
        <Route path="/close-button" component={CloseButtonShowcase} />
        <Route path="/search-input" component={SearchInputShowcase} />
        <Route path="/clipboard" component={ClipboardShowcase} />
        <Route path="/spinner" component={SpinnerShowcase} />
        <Route path="/empty" component={EmptyShowcase} />
        <Route path="/tag" component={TagShowcase} />
        <Route path="/bottom-sheet" component={BottomSheetShowcase} />
        <Route path="/card" component={CardShowcase} />
        <Route path="/slider" component={SliderShowcase} />
        <Route path="/bottom-navigation" component={BottomNavigationShowcase} />
        <Route path="/link" component={LinkShowcase} />
        <Route path="/drawer" component={DrawerShowcase} />
        <Route path="/tooltip" component={TooltipShowcase} />
        <Route path="/popover" component={PopoverShowcase} />
        <Route path="/fab" component={FabShowcase} />
        <Route path="/date-picker" component={DatePickerShowcase} />
        <Route path="/picker" component={PickerShowcase} />
        <Route path="/toggle-group" component={ToggleGroupShowcase} />
        <Route path="/pin-input" component={PinInputShowcase} />
        <Route path="/file-upload" component={FileUploadShowcase} />
        <Route path="/qr-code" component={QrCodeShowcase} />
        <Route path="/rating-group" component={RatingGroupShowcase} />
        <Route path="/progress" component={ProgressShowcase} />
        <Route path="/pagination" component={PaginationShowcase} />
        <Route path="/steps" component={StepsShowcase} />
        <Route path="/toggle" component={ToggleShowcase} />
        <Route path="/field" component={FieldShowcase} />
        <Route path="/fieldset" component={FieldsetShowcase} />
        <Route path="/sticky-header" component={StickyHeaderShowcase} />
        <Route path="/safe-area" component={SafeAreaShowcase} />
        <Route path="/back-to-top" component={BackToTopShowcase} />
        <Route path="/filter-group" component={FilterGroupShowcase} />
        <Route path="/signature-pad" component={SignaturePadShowcase} />
      </Route>
    </Router>
  )
}
