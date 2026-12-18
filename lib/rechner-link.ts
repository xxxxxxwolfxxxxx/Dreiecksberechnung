import { PEILUNG_EINHEITEN, PEILUNG_FELDER } from '@/lib/navigation/peilung-query'
import { pfadFuerForm } from '@/lib/navigation/pfade'
import { EINHEITEN } from '@/lib/rechner-query'
import { shapes } from '@/lib/shapes'

interface LinkInfo {
  /** Werte fuer den Beispiel-Link. */
  beispiel: Readonly<Record<string, number>>
  /** Welche Angaben zusammen fuer ein Ergebnis reichen. */
  angaben: string
}

/** Grundlage fuer die Anleitung auf den Rechnerseiten und fuer /llms.txt. */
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
  kreuzpeilung: {
    beispiel: { peilungA: 315, peilungB: 45, basisrichtung: 90, basislaenge: 4 },
    angaben: 'beide Peilungen, die Basisrichtung und der Abstand der Objekte',
  },
  'vier-strich-peilung': {
    beispiel: { peilung1: 45, peilung2: 90, distanz: 2 },
    angaben:
      'beide Seitenpeilungen und die Distanz oder statt der Distanz Fahrt und Zeit. Ohne Seitenpeilungen gelten 45° und 90°',
  },
}

/** Erlaubte URL-Parameter eines Rechners mit Beschreibung. */
export function linkFelder(id: string): Array<{ key: string; label: string }> {
  const felder = PEILUNG_FELDER[id] ?? shapes[id].inputs
  return felder.map(({ key, label, unit }) => ({ key, label: unit === 'angle' ? `${label} in Grad` : label }))
}

/** Erlaubte Laengeneinheiten eines Rechners. */
export function linkEinheiten(id: string): readonly string[] {
  return id in PEILUNG_FELDER ? PEILUNG_EINHEITEN : EINHEITEN
}

/** Relativer Beispiel-Link eines Rechners, z. B. /quader?a=6&b=4&c=3&einheit=cm */
export function beispielPfad(id: string): string {
  const query = Object.entries(LINK_INFOS[id].beispiel).map(([key, wert]) => `${key}=${wert}`)
  const einheit = id in PEILUNG_FELDER ? 'sm' : 'cm'
  return `${pfadFuerForm(id)}?${[...query, `einheit=${einheit}`].join('&')}`
}
