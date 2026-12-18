import { zuZahl } from '@/lib/rechner-query'

export const PEILUNG_EINHEITEN = ['sm', 'km', 'm'] as const

export interface PeilungFeld {
  key: string
  label: string
  unit: 'angle' | 'length' | 'speed' | 'time'
}

/** URL-Parameter je Peilungs-Route. Neue Keys auch im Matcher von proxy.ts ergänzen. */
export const PEILUNG_FELDER: Readonly<Record<string, readonly PeilungFeld[]>> = {
  kreuzpeilung: [
    { key: 'peilungA', label: 'rechtweisende Peilung vom Boot zu Objekt A', unit: 'angle' },
    { key: 'peilungB', label: 'rechtweisende Peilung vom Boot zu Objekt B', unit: 'angle' },
    { key: 'basisrichtung', label: 'rechtweisende Richtung von A nach B', unit: 'angle' },
    { key: 'basislaenge', label: 'Abstand der Objekte A und B', unit: 'length' },
  ],
  'vier-strich-peilung': [
    { key: 'peilung1', label: '1. Seitenpeilung, vom Kurs aus', unit: 'angle' },
    { key: 'peilung2', label: '2. Seitenpeilung, vom Kurs aus', unit: 'angle' },
    { key: 'distanz', label: 'zwischen den Peilungen gefahrene Distanz', unit: 'length' },
    { key: 'fahrt', label: 'Fahrt über Grund in Knoten', unit: 'speed' },
    { key: 'dauer', label: 'Zeit zwischen den Peilungen in Minuten', unit: 'time' },
  ],
}

const VOLLKREIS = 360

/**
 * Liest Peilungswerte aus der URL. Anders als bei den Formen ist 0° gültig
 * (Nord), und unmögliche Längen bleiben stehen, damit der Rechner sie mit
 * einer sprechenden Meldung ablehnt.
 */
export function peilungswerteAusQuery(route: string, params: URLSearchParams): Partial<Record<string, number>> {
  const felder = new Map(PEILUNG_FELDER[route].map(feld => [feld.key.toLowerCase(), feld]))
  const werte: Record<string, number> = {}

  for (const [name, roh] of params.entries()) {
    const feld = felder.get(name.toLowerCase())
    const wert = zuZahl(roh)

    if (!feld || !Number.isFinite(wert)) continue
    if (feld.unit === 'angle' && (wert < 0 || wert > VOLLKREIS)) continue

    werte[feld.key] = wert
  }

  return werte
}
