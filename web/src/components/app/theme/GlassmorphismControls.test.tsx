import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { GlassBackground } from '@/components/layout/GlassBackground'
import { useAppStore } from '@/stores'
import {
  GLASS_BLUR_DEFAULT,
  GLASS_BLUR_MAX,
  GLASS_BLUR_MIN,
  GLASS_TRANSPARENCY_DEFAULT,
  GLASS_TRANSPARENCY_MAX,
  GLASS_TRANSPARENCY_MIN,
} from '@/stores/slices/uiSlice'
import { GlassmorphismControls } from './GlassmorphismControls'

function resetGlassState() {
  useAppStore.setState({
    theme: 'light',
    resolvedTheme: 'light',
    glassmorphismEnabled: false,
    glassBackground: 'bg1',
    glassBlurLevel: GLASS_BLUR_DEFAULT,
    glassTransparency: GLASS_TRANSPARENCY_DEFAULT,
  })
  document.documentElement.className = ''
  document.documentElement.style.removeProperty('--glass-blur')
  document.documentElement.style.removeProperty('--glass-alpha')
}

describe('GlassmorphismControls and GlassBackground', () => {
  beforeEach(resetGlassState)
  afterEach(resetGlassState)

  it('toggles glassmorphism on and off cleanly without leaving leaked classes or variables', () => {
    render(
      <>
        <GlassBackground />
        <GlassmorphismControls />
      </>,
    )

    const toggle = screen.getByRole('switch', { name: 'Toggle Glassmorphism' })
    expect(toggle).toHaveAttribute('aria-checked', 'false')
    expect(document.documentElement.classList.contains('glassmorphism')).toBe(false)
    expect(screen.queryByLabelText('Backdrop Blur Level')).not.toBeInTheDocument()

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-checked', 'true')
    expect(document.documentElement.classList.contains('glassmorphism')).toBe(true)
    expect(document.documentElement.classList.contains('glass-bg-1')).toBe(true)
    expect(document.documentElement.style.getPropertyValue('--glass-blur')).toBe(`${GLASS_BLUR_DEFAULT}px`)
    expect(document.documentElement.style.getPropertyValue('--glass-alpha')).toBe('0.65')
    expect(screen.getByLabelText('Backdrop Blur Level')).toBeInTheDocument()

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-checked', 'false')
    expect(document.documentElement.classList.contains('glassmorphism')).toBe(false)
    expect(document.documentElement.classList.contains('glass-bg-1')).toBe(false)
    expect(document.documentElement.style.getPropertyValue('--glass-blur')).toBe('')
    expect(document.documentElement.style.getPropertyValue('--glass-alpha')).toBe('')
  })

  it('updates backdrop blur, transparency direction, and background image independently', () => {
    useAppStore.setState({ glassmorphismEnabled: true })
    render(
      <>
        <GlassBackground />
        <GlassmorphismControls />
      </>,
    )

    const blurSlider = screen.getByLabelText('Backdrop Blur Level') as HTMLInputElement
    const transparencySlider = screen.getByLabelText('Transparency Level') as HTMLInputElement

    fireEvent.change(blurSlider, { target: { value: String(GLASS_BLUR_MAX) } })
    expect(useAppStore.getState().glassBlurLevel).toBe(GLASS_BLUR_MAX)
    expect(document.documentElement.style.getPropertyValue('--glass-blur')).toBe(`${GLASS_BLUR_MAX}px`)
    expect(document.documentElement.style.getPropertyValue('--glass-alpha')).toBe('0.65')

    // Moving toward "Opaque" (left) increases surface opacity; moving toward "Transparent" (right) decreases it.
    fireEvent.change(transparencySlider, { target: { value: String(GLASS_TRANSPARENCY_MIN) } })
    expect(useAppStore.getState().glassTransparency).toBe(GLASS_TRANSPARENCY_MIN)
    expect(document.documentElement.style.getPropertyValue('--glass-alpha')).toBe('0.90')
    expect(document.documentElement.style.getPropertyValue('--glass-blur')).toBe(`${GLASS_BLUR_MAX}px`)

    fireEvent.change(transparencySlider, { target: { value: String(GLASS_TRANSPARENCY_MAX) } })
    expect(useAppStore.getState().glassTransparency).toBe(GLASS_TRANSPARENCY_MAX)
    expect(document.documentElement.style.getPropertyValue('--glass-alpha')).toBe('0.15')

    fireEvent.click(screen.getByRole('button', { name: /Background 2/i }))
    expect(useAppStore.getState().glassBackground).toBe('bg2')
    expect(document.documentElement.classList.contains('glass-bg-2')).toBe(true)
    expect(document.documentElement.classList.contains('glass-bg-1')).toBe(false)
  })

  it('does not inject inline light-mode color tokens when dark mode is active and clamps out-of-range values', () => {
    useAppStore.setState({ theme: 'dark', resolvedTheme: 'dark', glassmorphismEnabled: true })
    document.documentElement.classList.add('dark')
    render(<GlassBackground />)

    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(document.documentElement.classList.contains('glassmorphism')).toBe(true)
    expect(document.documentElement.style.getPropertyValue('--glass-card')).toBe('')
    expect(document.documentElement.style.getPropertyValue('--glass-background')).toBe('')

    useAppStore.getState().setGlassBlurLevel(999)
    useAppStore.getState().setGlassTransparency(-10)
    expect(useAppStore.getState().glassBlurLevel).toBe(GLASS_BLUR_MAX)
    expect(useAppStore.getState().glassTransparency).toBe(GLASS_TRANSPARENCY_MIN)

    useAppStore.getState().setGlassBlurLevel(GLASS_BLUR_MIN - 5)
    useAppStore.getState().setGlassTransparency(999)
    expect(useAppStore.getState().glassBlurLevel).toBe(GLASS_BLUR_MIN)
    expect(useAppStore.getState().glassTransparency).toBe(GLASS_TRANSPARENCY_MAX)
  })
})
