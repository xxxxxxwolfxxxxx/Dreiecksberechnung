import { shapes } from '@/lib/shapes'
import { EINHEITEN } from '@/lib/rechner-query'
import { LINK_INFOS, beispielPfad } from '@/lib/rechner-link'
import { SITE_URL } from '@/lib/site'

/** Erklaert, wie man eine Aufgabe samt Ergebnis verlinkt. */
export function LinkAnleitung({ shapeId }: { shapeId: string }) {
  const info = LINK_INFOS[shapeId]
  if (!info) return null

  const pfad = beispielPfad(shapeId)

  return (
    <section className="px-5 sm:px-7 py-6">
      <h3 className="text-[17px] font-semibold mb-2">Aufgabe als Link teilen</h3>
      <p className="text-[15px] text-ink-2 mb-3">
        Schreib die bekannten Werte einfach in die Adresse. Wer den Link öffnet, sieht sofort Ergebnis und
        Rechenweg. Es reicht: {info.angaben}.
      </p>
      {/* Bewusst <a> statt <Link>: kein Prefetch, und der Rechner startet frisch mit den Werten */}
      <a
        href={pfad}
        className="block rounded-[14px] border border-brand-200 bg-brand-50 px-4 py-3 font-mono text-[13.5px] text-brand-700 break-all underline-offset-4 hover:underline"
      >
        {SITE_URL}{pfad}
      </a>
      <dl className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-2">
        {shapes[shapeId].inputs.map(feld => (
          <div key={feld.key} className="flex gap-1.5">
            <dt><code className="font-mono font-semibold text-ink">{feld.key}</code></dt>
            <dd>{feld.label}{feld.unit === 'angle' && ' in Grad'}</dd>
          </div>
        ))}
        <div className="flex gap-1.5">
          <dt><code className="font-mono font-semibold text-ink">einheit</code></dt>
          <dd>{EINHEITEN.join(', ')}</dd>
        </div>
      </dl>
    </section>
  )
}
