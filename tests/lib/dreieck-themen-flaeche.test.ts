import { themaAusId } from '@/lib/dreieck-themen'

/**
 * Die Flaechen-Themenseite soll fuer die Suchanfragen rund um
 * "fläche dreieck berechnen" (GSC, Nov. 2026: ~8.700 Impressionen, Pos. 7–9)
 * klar staerker sein als die Startseite. Dafuer braucht sie die Begriffe in
 * Title/H1 und eigene Antworten, die es auf der Startseite nicht gibt.
 */
describe('Themenseite Dreieck-Fläche', () => {
  const thema = themaAusId('dreieck-flaeche')!

  it('beginnt Title und H1 mit der häufigsten Suchanfrage', () => {
    expect(thema.titel).toMatch(/^Fläche Dreieck berechnen/)
    expect(thema.titel.length).toBeLessThanOrEqual(60)
    expect(thema.h1).toBe('Fläche eines Dreiecks berechnen')
  })

  it('nutzt einen sprechenden Linktext für die Startseite', () => {
    expect(thema.linkText).toBe('Fläche eines Dreiecks berechnen')
  })

  it('enthält die Sonderfälle rechtwinklig und gleichseitig als Formel', () => {
    const formeln = thema.formeln.map(f => f.formel)
    expect(formeln).toContain('A = (a · b) / 2')
    expect(formeln).toContain('A = (√3 / 4) · a²')
  })

  it('beantwortet eigene Fragen zu m², drei Seiten und Sonderfällen', () => {
    const fragen = (thema.faq ?? []).map(e => e.frage)
    expect(fragen).toEqual(
      expect.arrayContaining([
        'Wie berechne ich die Fläche eines Dreiecks in m²?',
        'Wie berechne ich die Fläche eines Dreiecks mit drei Seiten?',
        'Wie berechnet man die Fläche eines rechtwinkligen Dreiecks?',
        'Wie groß ist die Fläche eines gleichseitigen Dreiecks?',
      ]),
    )
  })

  it('rechnet in den Antworten richtig', () => {
    // Heron mit 13, 14, 15: s = 21, A = √(21·8·7·6) = 84
    const s = (13 + 14 + 15) / 2
    expect(Math.sqrt(s * (s - 13) * (s - 14) * (s - 15))).toBe(84)
    // gleichseitig a = 6 cm: A = √3/4 · 36 ≈ 15,59
    expect((Math.sqrt(3) / 4 * 36).toFixed(2)).toBe('15.59')

    const text = (thema.faq ?? []).map(e => e.antwort).join(' ')
    expect(text).toContain('84 cm²')
    expect(text).toContain('15,59 cm²')
  })
})
