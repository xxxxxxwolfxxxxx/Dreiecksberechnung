import { LINK_INFOS, beispielPfad, linkEinheiten, linkFelder } from '@/lib/rechner-link'
import { SITE_URL } from '@/lib/site'

interface Props {
  /** Form-ID oder Peilungs-Route. */
  id: string
  /** Peilungsseiten haben groessere Abstaende und Tuerkis als Akzent. */
  variante?: 'form' | 'see'
}

const STIL = {
  form: {
    abschnitt: 'px-5 sm:px-7 py-6',
    titel: 'text-[17px] font-semibold',
    link: 'border-brand-200 bg-brand-50 text-brand-700',
  },
  see: {
    abschnitt: 'p-6 sm:p-8',
    titel: 'text-lg font-bold text-slate-800',
    link: 'border-teal-100 bg-teal-50/50 !text-teal-800',
  },
} as const

/** Erklaert, wie man eine Aufgabe samt Ergebnis verlinkt. */
export function LinkAnleitung({ id, variante = 'form' }: Props) {
  const info = LINK_INFOS[id]
  if (!info) return null

  const pfad = beispielPfad(id)
  const stil = STIL[variante]

  return (
    <section className={stil.abschnitt}>
      <h3 className={`mb-2 ${stil.titel}`}>Aufgabe als Link teilen</h3>
      <p className="text-[15px] text-ink-2 mb-3">
        Schreib die bekannten Werte einfach in die Adresse. Wer den Link öffnet, sieht sofort Ergebnis und
        Rechenweg. Es reicht: {info.angaben}.
      </p>
      {/* Bewusst <a> statt <Link>: kein Prefetch, und der Rechner startet frisch mit den Werten */}
      <a
        href={pfad}
        className={`block rounded-[14px] border px-4 py-3 font-mono text-[13.5px] break-all underline-offset-4 hover:underline ${stil.link}`}
      >
        {SITE_URL}{pfad}
      </a>
      <dl className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-2">
        {[...linkFelder(id), { key: 'einheit', label: linkEinheiten(id).join(', ') }].map(feld => (
          <div key={feld.key} className="flex gap-1.5">
            <dt><code className="font-mono font-semibold text-ink">{feld.key}</code></dt>
            <dd>{feld.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
