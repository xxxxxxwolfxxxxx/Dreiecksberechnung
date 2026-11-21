import { formatNumber } from '@/lib/format'

/**
 * Eigener Abschnitt zur Mantelfläche auf /zylinder.
 *
 * Hintergrund (GSC, 28 Tage bis 19.11.2026): Die Mantelflächen-Anfragen
 * ("mantelfläche zylinder", "zylinder mantelfläche berechnen", "mantelfläche
 * rohr" …) bringen rund 1.000 Impressionen auf Position 10–13, aber keinen
 * Klick. Die Seite behandelte die Mantelfläche bisher nur als eine Formel
 * unter vielen.
 */

/** Rohr-Beispiel in Metern: Durchmesser d, Länge l */
export const MANTEL_BEISPIEL = { d: 0.15, l: 1 } as const

const mantelBeispiel = Math.PI * MANTEL_BEISPIEL.d * MANTEL_BEISPIEL.l
const zweiStellen = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2 })

interface Frage {
  frage: string
  antwort: string
}

const FRAGEN: Frage[] = [
  {
    frage: 'Was ist der Unterschied zwischen Mantelfläche und Oberfläche?',
    antwort: 'Die Mantelfläche ist nur die gewölbte Seitenwand. Die Oberfläche ist alles zusammen: Mantel plus Deckel plus Boden, also O = M + 2 · π · r². Für ein offenes Rohr zählt nur der Mantel, für eine geschlossene Dose die ganze Oberfläche.',
  },
  {
    frage: 'Wie berechne ich die Mantelfläche mit dem Durchmesser?',
    antwort: 'Da der Umfang π · d ist, gilt direkt M = π · d · h. Du musst den Durchmesser also nicht erst halbieren. Im Rechner oben trägst du den Radius ein, also die Hälfte des Durchmessers.',
  },
  {
    frage: 'Außen- oder Innendurchmesser beim Rohr?',
    antwort: 'Für alles, was außen auf das Rohr kommt (Farbe, Dämmung, Folie), nimmst du den Außendurchmesser. Für eine Innenbeschichtung den Innendurchmesser. Bei dünnwandigen Rohren ist der Unterschied klein, bei dicken Dämmschalen nicht.',
  },
]

function MantelSkizze() {
  return (
    <svg
      viewBox="0 0 330 140"
      role="img"
      aria-label="Ein Zylinder, dessen Mantel zu einem Rechteck abgerollt ist: Breite gleich Umfang π · d, Höhe gleich h"
      className="w-full max-w-[420px] h-auto"
    >
      {/* Zylinder */}
      <ellipse cx="50" cy="28" rx="32" ry="9" fill="var(--color-brand-50)" stroke="var(--color-brand-600)" strokeWidth="2" />
      <path d="M18 28 V112 A32 9 0 0 0 82 112 V28" fill="var(--color-brand-100)" stroke="var(--color-brand-600)" strokeWidth="2" />
      <path d="M18 112 A32 9 0 0 1 82 112" fill="none" stroke="var(--color-brand-600)" strokeWidth="1.5" strokeDasharray="4 4" />
      <line x1="50" y1="28" x2="82" y2="28" stroke="var(--color-brand-700)" strokeWidth="1.5" />
      <text x="66" y="14" textAnchor="middle" fontSize="11" fill="var(--color-brand-700)" fontFamily="ui-monospace, monospace">r</text>

      {/* Pfeil */}
      <path d="M100 70 H128" stroke="currentColor" strokeWidth="1.5" className="text-ink-3" markerEnd="url(#mantel-pfeil)" />
      <defs>
        <marker id="mantel-pfeil" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
        </marker>
      </defs>

      {/* abgerolltes Rechteck */}
      <rect x="144" y="28" width="160" height="84" rx="3" fill="var(--color-brand-100)" stroke="var(--color-brand-600)" strokeWidth="2" />
      <text x="224" y="74" textAnchor="middle" fontSize="15" fontWeight="600" fill="var(--color-brand-700)" fontFamily="ui-monospace, monospace">M</text>
      <text x="224" y="130" textAnchor="middle" fontSize="11" fill="var(--color-brand-700)" fontFamily="ui-monospace, monospace">U = π · d</text>
      <text x="312" y="74" textAnchor="start" fontSize="12" fill="var(--color-brand-700)" fontFamily="ui-monospace, monospace">h</text>
    </svg>
  )
}

export function ZylinderMantelflaeche() {
  const dCm = formatNumber(MANTEL_BEISPIEL.d * 100)
  const dM = formatNumber(MANTEL_BEISPIEL.d)
  const l = formatNumber(MANTEL_BEISPIEL.l)

  return (
    <article
      aria-labelledby="mantel-heading"
      className="bg-white rounded-[22px] border border-line overflow-hidden divide-y divide-line-soft"
    >
      <section className="px-5 sm:px-7 pt-7 pb-6 grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] sm:items-center">
        <div>
          <h2 id="mantel-heading" className="text-[26px] font-bold leading-tight tracking-[-0.02em] mb-3 text-pretty">
            Mantelfläche eines Zylinders berechnen
          </h2>
          <p className="text-[16.5px] text-ink-2 text-pretty">
            Schneidest du den Mantel eines Zylinders der Länge nach auf und rollst ihn ab, liegt ein Rechteck vor
            dir. Seine Breite ist der Kreisumfang, seine Höhe die Zylinderhöhe. Die Mantelfläche ist also einfach
            Umfang mal Höhe.
          </p>
        </div>
        <MantelSkizze />
      </section>

      <section className="px-5 sm:px-7 py-6">
        <h3 className="text-[17px] font-semibold mb-3.5">Die Formel – mit Radius oder Durchmesser</h3>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <div className="flex flex-col gap-2 rounded-[14px] border border-line-soft px-4 py-3.5">
            <code className="rounded-lg bg-brand-50 px-3 py-2 font-mono text-[15px] font-semibold text-brand-700">
              M = 2 · π · r · h
            </code>
            <p className="text-sm text-ink-2">Mit dem Radius r: Der Umfang ist 2 · π · r, mal der Höhe h.</p>
          </div>
          <div className="flex flex-col gap-2 rounded-[14px] border border-line-soft px-4 py-3.5">
            <code className="rounded-lg bg-brand-50 px-3 py-2 font-mono text-[15px] font-semibold text-brand-700">
              M = π · d · h
            </code>
            <p className="text-sm text-ink-2">Mit dem Durchmesser d – praktisch bei Rohren, deren Maß meist als Durchmesser angegeben ist.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="mantel-beispiel-heading" className="px-5 sm:px-7 py-6 bg-[#fbfbfd]">
        <h3 id="mantel-beispiel-heading" className="text-[17px] font-semibold mb-2">
          Beispiel: Ofenrohr streichen
        </h3>
        <p className="text-[15px] text-ink-2 mb-3.5">
          Ein Ofenrohr hat {dCm} cm Außendurchmesser und ist {l} m lang. Wie viel Fläche muss mit Ofenlack
          gestrichen werden?
        </p>
        <ol className="flex flex-col gap-2">
          {[
            `Durchmesser in Meter: d = ${dCm} cm = ${dM} m`,
            `Formel mit Durchmesser: M = π · d · h`,
            `Einsetzen: M = π · ${dM} · ${l}`,
            `M ≈ ${zweiStellen.format(mantelBeispiel)} m² Lackfläche`,
          ].map((schritt, i, alle) => {
            const letzter = i === alle.length - 1
            return (
              <li key={schritt} className="grid grid-cols-[28px_minmax(0,1fr)] items-center gap-3">
                <span className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-[13px] font-semibold ${letzter ? 'bg-brand-600 text-white' : 'bg-brand-100 text-brand-700'}`}>
                  {i + 1}
                </span>
                <span className={`rounded-[10px] border px-3 py-2 font-mono text-[13.5px] ${letzter ? 'border-brand-200 bg-brand-50 font-semibold text-brand-700' : 'border-line-soft bg-white text-ink'}`}>
                  {schritt}
                </span>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="px-5 sm:px-7 pt-6 pb-7">
        <div className="flex flex-col divide-y divide-line-soft">
          {FRAGEN.map(f => (
            <div key={f.frage} className="py-3.5 first:pt-0 last:pb-0">
              <h3 className="text-[15.5px] font-semibold mb-1">{f.frage}</h3>
              <p className="text-sm text-ink-2 text-pretty">{f.antwort}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  )
}
