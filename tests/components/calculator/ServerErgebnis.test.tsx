/** @jest-environment node */
import { renderToString } from 'react-dom/server'
import { ShapeCalculator } from '@/components/calculator/ShapeCalculator'
import { StartwerteProvider, type Startwerte } from '@/components/calculator/Startwerte'

const alsText = (shapeId: string, startwerte: Startwerte) =>
  renderToString(
    <StartwerteProvider startwerte={startwerte}>
      <ShapeCalculator shapeId={shapeId} />
    </StartwerteProvider>,
  ).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')

describe('Ergebnis im Server-HTML', () => {
  test('enthält Ergebnis in der gewünschten Einheit ohne Browser', () => {
    const text = alsText('dreieck', { werte: { a: 3, b: 4, c: 5 }, einheit: 'm' })
    expect(text).toContain('Ergebnis berechnet')
    expect(text).toContain('6 m²')
    expect(text).toContain('Kosinussatz (SSS)')
  })

  test('nennt bei zwei möglichen Dreiecken beide Lösungen', () => {
    const text = alsText('dreieck', { werte: { a: 6, b: 8, alpha: 40 } })
    expect(text).toMatch(/Lösung 1 ?: a = 6 cm/)
    expect(text).toMatch(/Lösung 2 ?: a = 6 cm/)
  })

  test('meldet unmögliche Angaben', () => {
    expect(alsText('dreieck', { werte: { a: 1, b: 1, c: 9 } })).toContain('Fehler bei der Berechnung')
  })

  test('ist bei jedem Rendern identisch, damit die Hydration passt', () => {
    const werte = { werte: { a: 3, b: 4, c: 5 } }
    const erster = alsText('dreieck', werte)
    for (let i = 0; i < 10; i++) expect(alsText('dreieck', werte)).toBe(erster)
  })
})
