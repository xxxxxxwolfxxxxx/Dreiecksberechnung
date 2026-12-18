import { pfadFuerForm } from '@/lib/navigation/pfade'

interface LinkInfo {
  /** Werte fuer den Beispiel-Link. */
  beispiel: Readonly<Record<string, number>>
  /** Welche Angaben zusammen fuer ein Ergebnis reichen. */
  angaben: string
}

/** Grundlage fuer die Anleitung auf den Formseiten und fuer /llms.txt. */
export const LINK_INFOS: Readonly<Record<string, LinkInfo>> = {
  dreieck: {
    beispiel: { a: 5, b: 7, c: 8 },
    angaben: 'drei Seiten, zwei Seiten und ein Winkel, eine Seite und zwei Winkel oder zwei Seiten und die Höhe auf eine davon',
  },
  kreis: { beispiel: { r: 5 }, angaben: 'ein Wert: Radius, Durchmesser, Umfang oder Fläche' },
  rechteck: { beispiel: { a: 6, b: 4 }, angaben: 'beide Seiten oder eine Seite und Diagonale, Fläche oder Umfang' },
  trapez: {
    beispiel: { a: 8, c: 4, h: 3 },
    angaben: 'a, c und die Höhe, a, c und die Fläche oder alle vier Seiten',
  },
  parallelogramm: {
    beispiel: { a: 6, b: 4, alpha: 60 },
    angaben: 'a und b zusammen mit Winkel α, Höhe h_a oder Diagonale d1',
  },
  raute: { beispiel: { a: 5, alpha: 60 }, angaben: 'Seite und Winkel α, Seite und Höhe oder beide Diagonalen' },
  wuerfel: { beispiel: { a: 4 }, angaben: 'die Kantenlänge' },
  quader: { beispiel: { a: 6, b: 4, c: 3 }, angaben: 'Länge, Breite und Höhe' },
  kugel: { beispiel: { r: 5 }, angaben: 'der Radius' },
  zylinder: { beispiel: { r: 3, h: 10 }, angaben: 'Radius und Höhe' },
  kegel: { beispiel: { r: 4, h: 8 }, angaben: 'Radius und Höhe' },
  pyramide: { beispiel: { a: 6, h: 8 }, angaben: 'Grundkante und Höhe' },
}

/** Relativer Beispiel-Link einer Form, z. B. /quader?a=6&b=4&c=3&einheit=cm */
export function beispielPfad(shapeId: string): string {
  const query = Object.entries(LINK_INFOS[shapeId].beispiel).map(([key, wert]) => `${key}=${wert}`)
  return `${pfadFuerForm(shapeId)}?${[...query, 'einheit=cm'].join('&')}`
}
