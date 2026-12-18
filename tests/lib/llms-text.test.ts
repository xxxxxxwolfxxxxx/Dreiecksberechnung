import { llmsText } from '@/lib/llms-text'
import { beispielPfad } from '@/lib/rechner-link'
import { werteAusQuery } from '@/lib/rechner-query'
import { PEILUNG_FELDER } from '@/lib/navigation/peilung-query'
import { pfadFuerForm } from '@/lib/navigation/pfade'
import { shapeList } from '@/lib/shapes'
import { absoluteUrl, SITE_URL } from '@/lib/site'

describe('Ergebnis-Links', () => {
  test.each(shapeList.map(s => [s.id, s] as const))('%s: Beispiel-Link liefert ein Ergebnis', (id, shape) => {
    const query = new URL(beispielPfad(id), SITE_URL).searchParams

    const { solutions, error } = shape.solve(werteAusQuery(shape, query))

    expect(error).toBeUndefined()
    expect(solutions.length).toBeGreaterThan(0)
  })

  test('llms.txt nennt jede Form mit Adresse, Beispiel und allen Parametern', () => {
    const text = llmsText()
    for (const shape of shapeList) {
      expect(text).toContain(`(${absoluteUrl(pfadFuerForm(shape.id))})`)
      expect(text).toContain(beispielPfad(shape.id))
      for (const feld of shape.inputs) expect(text).toContain(`\`${feld.key}\``)
    }
    for (const [id, felder] of Object.entries(PEILUNG_FELDER)) {
      expect(text).toContain(beispielPfad(id))
      for (const feld of felder) expect(text).toContain(`\`${feld.key}\``)
    }
    expect(text).not.toContain('undefined')
  })
})
