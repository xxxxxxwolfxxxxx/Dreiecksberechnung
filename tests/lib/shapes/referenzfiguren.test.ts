import { shapes } from '@/lib/shapes'

const sin = (grad: number) => Math.sin((grad * Math.PI) / 180)
const cos = (grad: number) => Math.cos((grad * Math.PI) / 180)
const { PI, sqrt } = Math

/** Unabhängig vom Solver berechnete Figuren: alle Größen passen zusammen. */
const PARALLELOGRAMM = {
  a: 30, b: 20, alpha: 64, beta: 116, h_a: 20 * sin(64), flaeche: 600 * sin(64), umfang: 100,
  d1: sqrt(1300 - 1200 * cos(64)), d2: sqrt(1300 + 1200 * cos(64)),
}
// Ecken (0|0), (10|0), (8|3), (1|3) – bewusst nicht gleichschenklig
const TRAPEZ = {
  a: 10, c: 7, h: 3, b: sqrt(13), d: sqrt(10), flaeche: 25.5, mittellinie: 8.5, umfang: 17 + sqrt(13) + sqrt(10),
}
const RAUTE = {
  a: 5, alpha: 60, beta: 120, h: 5 * sin(60), d1: 5, d2: 10 * cos(30), flaeche: 25 * sin(60), umfang: 20,
}
const RECHTECK = { a: 6, b: 4, flaeche: 24, umfang: 20, diagonale: sqrt(52) }
// 3-4-5-Dreieck
const DREIECK = {
  a: 3, b: 4, c: 5, alpha: 36.8698976, beta: 53.1301024, gamma: 90,
  h_a: 4, h_b: 3, h_c: 2.4, flaeche: 6, umfang: 12,
}
const KREIS = { r: 5, d: 10, umfang: 10 * PI, flaeche: 25 * PI }

const FAELLE: Array<[string, Record<string, number>, string[]]> = [
  ['parallelogramm', PARALLELOGRAMM, ['a b alpha', 'a b h_a', 'a b d1', 'a alpha h_a']],
  ['trapez', TRAPEZ, ['a b c d', 'a b c d h', 'a b c d flaeche']],
  ['raute', RAUTE, ['a alpha', 'a h', 'd1 d2']],
  ['rechteck', RECHTECK, ['a b', 'a diagonale', 'a flaeche', 'a umfang', 'b diagonale', 'b flaeche', 'b umfang']],
  ['dreieck', DREIECK, ['a b c', 'a b gamma', 'b c alpha', 'a c beta', 'a beta gamma', 'c alpha beta', 'b c h_b', 'a c h_c']],
  ['kreis', KREIS, ['r', 'd', 'umfang', 'flaeche']],
  ['wuerfel', { a: 3, volumen: 27, oberflaeche: 54 }, ['a']],
  ['quader', { a: 6, b: 4, c: 3, volumen: 72, oberflaeche: 108, raumdiagonale: sqrt(61) }, ['a b c']],
  ['kugel', { r: 3, volumen: 36 * PI, oberflaeche: 36 * PI }, ['r']],
  ['zylinder', { r: 3, h: 5, volumen: 45 * PI, mantelflaeche: 30 * PI, oberflaeche: 48 * PI }, ['r h']],
  ['kegel', { r: 3, h: 4, volumen: 12 * PI, mantelflaeche: 15 * PI, oberflaeche: 24 * PI }, ['r h']],
  ['pyramide', { a: 6, h: 4, volumen: 48, mantelflaeche: 60, oberflaeche: 96 }, ['a h']],
]

const EINZELN = FAELLE.flatMap(([id, figur, kombis]) => kombis.map(kombi => ({ id, figur, kombi })))

describe('Referenzfiguren', () => {
  test.each(EINZELN)('$id aus $kombi', ({ id, figur, kombi }) => {
    const eingabe = Object.fromEntries(kombi.split(' ').map(key => [key, figur[key]]))

    const { solutions, error } = shapes[id].solve(eingabe)

    expect(error).toBeUndefined()
    const passt = solutions.some(({ values }) =>
      Object.entries(figur).every(([key, soll]) => !(key in values) || Math.abs(Number(values[key]) - soll) < 1e-4),
    )
    expect(passt ? 'passt' : solutions.map(l => l.values)).toBe('passt')
  })

  test('Parallelogramm: Beispiel der eigenen Seite (30, 20, Höhe 18) ergibt 540', () => {
    const { solutions } = shapes.parallelogramm.solve({ a: 30, b: 20, h_a: 18 })
    expect(solutions[0].values.flaeche).toBeCloseTo(540)
  })

  test('Parallelogramm: Höhe länger als Seite b ist unmöglich', () => {
    expect(shapes.parallelogramm.solve({ a: 30, b: 20, h_a: 25 }).error).toMatch(/Höhe/)
  })

  test('Trapez: angenommene Schenkel werden im Rechenweg genannt', () => {
    const { solutions } = shapes.trapez.solve({ a: 10, c: 7, h: 3 })
    expect(solutions[0].steps.join(' ')).toMatch(/gleichschenklig/)
  })
})
