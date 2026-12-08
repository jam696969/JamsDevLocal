import { useCallback, useState, type CSSProperties, type ReactNode } from 'react'
import AccessibleDialog from './AccessibleDialog'

type DemoCategory = 'restaurant' | 'real-estate' | 'healthcare' | 'construction' | 'beauty-salon'
type ColorMode = 'light' | 'dark'

type PaletteOption = {
  id: string
  name: string
  lightAccent: string
  darkAccent: string
}

const palettes = {
  restaurant: [
    { id: 'ember', name: 'Ember', lightAccent: '#9f4f31', darkAccent: '#d8875e' },
    { id: 'olive', name: 'Olive Grove', lightAccent: '#586b3d', darkAccent: '#9caf73' },
    { id: 'plum', name: 'Midnight Plum', lightAccent: '#704b7e', darkAccent: '#b18ac1' },
    { id: 'coastal', name: 'Coastal Blue', lightAccent: '#376d82', darkAccent: '#80b4c8' },
    { id: 'rose', name: 'Rosewood', lightAccent: '#9a4e5e', darkAccent: '#d88b9b' },
  ],
  'real-estate': [
    { id: 'heritage', name: 'Heritage Navy', lightAccent: '#34577a', darkAccent: '#83a9d0' },
    { id: 'sage', name: 'Estate Sage', lightAccent: '#526c54', darkAccent: '#9bb69b' },
    { id: 'sandstone', name: 'Sandstone', lightAccent: '#8a693b', darkAccent: '#c9a76e' },
    { id: 'burgundy', name: 'Burgundy', lightAccent: '#7d3f50', darkAccent: '#c07a8c' },
    { id: 'slate', name: 'Blue Slate', lightAccent: '#536b82', darkAccent: '#95aec6' },
  ],
  healthcare: [
    { id: 'harbor', name: 'Harbor Teal', lightAccent: '#286b70', darkAccent: '#77b9ba' },
    { id: 'sky', name: 'Clear Sky', lightAccent: '#3e6694', darkAccent: '#8badde' },
    { id: 'sage', name: 'Fresh Sage', lightAccent: '#527451', darkAccent: '#9cbc93' },
    { id: 'orchid', name: 'Soft Orchid', lightAccent: '#75568c', darkAccent: '#b99bd0' },
    { id: 'coral', name: 'Gentle Coral', lightAccent: '#a34f45', darkAccent: '#df9383' },
  ],
  construction: [
    { id: 'copper', name: 'Safety Copper', lightAccent: '#a94f22', darkAccent: '#e78b5c' },
    { id: 'blueprint', name: 'Blueprint', lightAccent: '#3d6385', darkAccent: '#8bb6dc' },
    { id: 'forest', name: 'Forest Steel', lightAccent: '#456b52', darkAccent: '#90b89b' },
    { id: 'brass', name: 'Brass & Stone', lightAccent: '#846323', darkAccent: '#c7a854' },
    { id: 'oxide', name: 'Oxide Red', lightAccent: '#873e35', darkAccent: '#cf8274' },
  ],
  'beauty-salon': [
    { id: 'rose-quartz', name: 'Rose Quartz', lightAccent: '#994f61', darkAccent: '#d98da0' },
    { id: 'lavender', name: 'Lavender Veil', lightAccent: '#72598e', darkAccent: '#b49ad0' },
    { id: 'botanical', name: 'Botanical', lightAccent: '#536d4e', darkAccent: '#9ab28e' },
    { id: 'champagne', name: 'Champagne', lightAccent: '#84612f', darkAccent: '#c9a36b' },
    { id: 'berry', name: 'Deep Berry', lightAccent: '#873f67', darkAccent: '#cd83a8' },
  ],
} as const satisfies Record<DemoCategory, readonly PaletteOption[]>

const categoryLabels: Record<DemoCategory, string> = {
  restaurant: 'Restaurant',
  'real-estate': 'Real Estate',
  healthcare: 'Dental Clinic',
  construction: 'Construction',
  'beauty-salon': 'Beauty Salon',
}

type ThemeVariables = CSSProperties & {
  '--demo-accent': string
  '--demo-on-accent': string
  '--demo-page': string
  '--demo-surface': string
  '--demo-surface-strong': string
  '--demo-nav': string
  '--demo-text': string
  '--demo-nav-text': string
  '--demo-muted': string
  '--demo-border': string
  '--demo-glass-filter': string
}

function getContrastText(hexColor: string) {
  const color = hexColor.replace('#', '')
  const red = parseInt(color.slice(0, 2), 16)
  const green = parseInt(color.slice(2, 4), 16)
  const blue = parseInt(color.slice(4, 6), 16)
  const brightness = (red * 299 + green * 587 + blue * 114) / 1000

  return brightness > 150 ? '#1b1715' : '#ffffff'
}

function getThemeVariables(palette: PaletteOption, mode: ColorMode, customAccent: string | null): ThemeVariables {
  const isDark = mode === 'dark'

  return {
    '--demo-accent': customAccent ?? (isDark ? palette.darkAccent : palette.lightAccent),
    '--demo-on-accent': customAccent ? getContrastText(customAccent) : isDark ? '#1b1715' : '#ffffff',
    '--demo-page': isDark ? '#17110d' : '#f3f0eb',
    '--demo-surface': isDark ? 'rgba(24, 20, 17, .1)' : 'rgba(246, 242, 236, .18)',
    '--demo-surface-strong': isDark ? 'rgba(24, 20, 17, .18)' : 'rgba(246, 242, 236, .26)',
    '--demo-nav': isDark ? 'rgba(24, 20, 17, .14)' : 'rgba(246, 242, 236, .22)',
    '--demo-text': isDark ? '#fff7ed' : '#25211e',
    '--demo-nav-text': isDark ? '#fff7ed' : '#25211e',
    '--demo-muted': isDark ? '#e4d8cb' : '#5f5852',
    '--demo-border': isDark ? 'rgba(255, 255, 255, .13)' : 'rgba(45, 37, 31, .1)',
    '--demo-glass-filter': 'blur(8px) saturate(1.1)',
  }
}

export default function DemoColorThemePicker({
  category,
  children,
}: {
  category: DemoCategory
  children: ReactNode
}) {
  const options = palettes[category]
  const [paletteId, setPaletteId] = useState<string>(options[0].id)
  const [mode, setMode] = useState<ColorMode>('dark')
  const [customAccent, setCustomAccent] = useState<string | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const selectedPalette = options.find((palette) => palette.id === paletteId) ?? options[0]
  const currentAccent = customAccent ?? (mode === 'dark' ? selectedPalette.darkAccent : selectedPalette.lightAccent)
  const closeDialog = useCallback(() => setIsOpen(false), [])

  return (
    <div
      className="demo-theme-root"
      data-demo-category={category}
      data-color-palette={customAccent ? 'custom' : selectedPalette.id}
      data-color-mode={mode}
      style={getThemeVariables(selectedPalette, mode, customAccent)}
    >
      {children}
      <button
        className="demo-theme-trigger"
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <span className="demo-theme-trigger-swatches" aria-hidden="true">
          <i style={{ backgroundColor: currentAccent }} />
          <i style={{ backgroundColor: mode === 'dark' ? selectedPalette.lightAccent : selectedPalette.darkAccent }} />
        </span>
        <span>Color theme</span>
      </button>
      {isOpen && (
        <AccessibleDialog
          className="demo-theme-modal"
          label={`${categoryLabels[category]} color themes`}
          onClose={closeDialog}
        >
          <button className="demo-theme-close" type="button" aria-label="Close color themes" data-dialog-close="true">×</button>
          <p className="demo-theme-eyebrow">{categoryLabels[category]} demo</p>
          <h2>Choose a color theme</h2>
          <p className="demo-theme-description">Choose a palette or pick a custom accent, then preview it in light or dark mode.</p>
          <div className="demo-theme-mode" role="group" aria-label="Color mode">
            {(['light', 'dark'] as const).map((themeMode) => (
              <button
                key={themeMode}
                type="button"
                aria-pressed={mode === themeMode}
                onClick={() => setMode(themeMode)}
              >
                {themeMode === 'light' ? 'Light mode' : 'Dark mode'}
              </button>
            ))}
          </div>
          <label className="demo-theme-custom">
            <span>
              <strong>Custom accent</strong>
              <small>Pick a color for this demo</small>
            </span>
            <input
              type="color"
              aria-label="Custom accent color"
              value={currentAccent}
              onChange={(event) => setCustomAccent(event.target.value)}
            />
          </label>
          <div className="demo-theme-options">
            {options.map((palette) => (
              <button
                key={palette.id}
                className="demo-theme-option"
                type="button"
                aria-pressed={!customAccent && selectedPalette.id === palette.id}
                onClick={() => {
                  setPaletteId(palette.id)
                  setCustomAccent(null)
                }}
              >
                <span className="demo-theme-option-swatches" aria-hidden="true">
                  <i style={{ backgroundColor: palette.lightAccent }} />
                  <i style={{ backgroundColor: palette.darkAccent }} />
                </span>
                <span className="demo-theme-option-name">{palette.name}</span>
                <span className="demo-theme-option-selected">{!customAccent && selectedPalette.id === palette.id ? 'Selected' : 'Preview'}</span>
              </button>
            ))}
          </div>
        </AccessibleDialog>
      )}
    </div>
  )
}
