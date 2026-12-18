/** @jest-environment node */
import type { ComponentType } from 'react'
import { renderToString } from 'react-dom/server'
import { StartwerteProvider } from '@/components/calculator/Startwerte'
import { KreuzpeilungRechner } from '@/components/navigation/KreuzpeilungRechner'
import { VersegelungRechner } from '@/components/navigation/VersegelungRechner'
import { PEILUNG_EINHEITEN, peilungswerteAusQuery } from '@/lib/navigation/peilung-query'
import { einheitAusQuery } from '@/lib/rechner-query'

function alsText(Rechner: ComponentType, route: string, query: string): string {
  const params = new URLSearchParams(query)
  const startwerte = {
    werte: peilungswerteAusQuery(route, params),
    einheit: einheitAusQuery(params, PEILUNG_EINHEITEN),
    ausLink: true,
  }
  return renderToString(<StartwerteProvider startwerte={startwerte}><Rechner /></StartwerteProvider>)
    .replace(/<!-- -->/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
}

const kreuz = (query: string) => alsText(KreuzpeilungRechner, 'kreuzpeilung', query)
const versegelung = (query: string) => alsText(VersegelungRechner, 'vier-strich-peilung', query)

describe('Kreuzpeilung per Link', () => {
  test('rechnet im Server-HTML mit den Werten aus dem Link', () => {
    // Basis 6 km nach Ost, Boot mittig 3 km davor
    const text = kreuz('peilungA=315&peilungB=45&basisrichtung=90&basislaenge=6&einheit=km')
    expect(text).toMatch(/Abstand zur Basislinie 3 km/)
    expect(text).toMatch(/Entfernung zu A 4,2426 km/)
  })

  test('akzeptiert 0° als Peilung nach Nord', () => {
    // Boot (0|0), A (0|3), B (3|3)
    expect(kreuz('peilungA=0&peilungB=45&basisrichtung=90&basislaenge=3')).toMatch(/Entfernung zu A 3 sm/)
  })

  test.each(['peilungA=315&peilungB=45&basislaenge=4', 'peilungA=abc', 'peilungA=999&peilungB=45&basisrichtung=90&basislaenge=4'])(
    'füllt fehlende oder ungültige Angaben nicht mit Beispielwerten auf: %s',
    query => {
      const text = kreuz(query)
      expect(text).not.toContain('Sinussatz (WSW)')
      expect(text).toContain('dann erscheint hier das Peildreieck')
    },
  )

  test('meldet widersprüchliche Richtungen', () => {
    expect(kreuz('peilungA=315&peilungB=45&basisrichtung=270&basislaenge=4')).toContain('kein Standort bestimmen')
  })
})

describe('Vier-Strich-Peilung per Link', () => {
  test('rechnet mit Distanz und Dezimalkomma', () => {
    expect(versegelung('peilung1=45&peilung2=90&distanz=2,5&einheit=km')).toMatch(/Querabstand 2,5 km/)
  })

  test('rechnet aus Fahrt und Zeit immer in Seemeilen', () => {
    expect(versegelung('peilung1=45&peilung2=90&fahrt=6&dauer=30&einheit=km')).toMatch(/Querabstand 3 sm/)
  })

  test('nimmt ohne Peilungen 45° und 90° an', () => {
    expect(versegelung('distanz=3')).toMatch(/Querabstand 3 sm/)
  })

  test.each(['peilung1=30&distanz=2', 'peilung1=30&peilung2=60', 'peilung1=30&peilung2=60&fahrt=6'])(
    'füllt fehlende Angaben nicht auf: %s',
    query => expect(versegelung(query)).not.toContain('Querabstand'),
  )

  test('meldet unmögliche Distanz', () => {
    expect(versegelung('peilung1=45&peilung2=90&distanz=-2')).toContain('muss größer als 0 sein')
  })
})
