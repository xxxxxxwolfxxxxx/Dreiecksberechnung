import { render, screen, within } from '@testing-library/react'
import { ZylinderMantelflaeche, MANTEL_BEISPIEL } from '@/components/ZylinderMantelflaeche'

describe('ZylinderMantelflaeche', () => {
  it('hat eine eigene Überschrift zur Mantelfläche', () => {
    render(<ZylinderMantelflaeche />)
    expect(
      screen.getByRole('heading', { level: 2, name: 'Mantelfläche eines Zylinders berechnen' }),
    ).toBeInTheDocument()
  })

  it('zeigt die Formel mit Radius und mit Durchmesser', () => {
    render(<ZylinderMantelflaeche />)
    expect(screen.getAllByText('M = 2 · π · r · h').length).toBeGreaterThan(0)
    expect(screen.getAllByText('M = π · d · h').length).toBeGreaterThan(0)
  })

  it('rechnet das Rohr-Beispiel richtig vor', () => {
    const { d, l } = MANTEL_BEISPIEL
    const m = Math.PI * d * l
    expect(m.toFixed(3)).toBe('0.471')

    render(<ZylinderMantelflaeche />)
    const beispiel = screen.getByRole('region', { name: /Beispiel/ })
    expect(within(beispiel).getByText(/0,47 m²/)).toBeInTheDocument()
  })

  it('erklärt den Unterschied zur Oberfläche', () => {
    render(<ZylinderMantelflaeche />)
    expect(
      screen.getByRole('heading', { level: 3, name: /Unterschied.*Oberfläche/ }),
    ).toBeInTheDocument()
  })
})
