import Link from 'next/link'
import type { FaqEintrag } from '@/lib/dreieck-themen'

type Props = {
  /** id der Überschrift, für aria-labelledby */
  id: string
  titel: string
  eintraege: FaqEintrag[]
}

/**
 * Sichtbare Frage-Antwort-Liste. Bewusst ohne FAQPage-JSON-LD: Google zeigt
 * FAQ-Rich-Results seit 2023 nur noch für Behörden- und Gesundheitsseiten.
 */
export function FaqListe({ id, titel, eintraege }: Props) {
  return (
    <section aria-labelledby={id} className="rounded-[22px] bg-white border border-line p-6 sm:px-7">
      <h2 id={id} className="text-xl font-bold tracking-tight mb-1.5">
        {titel}
      </h2>
      <div className="flex flex-col divide-y divide-line-soft">
        {eintraege.map(eintrag => (
          <div key={eintrag.frage} className="py-3.5 last:pb-0">
            <h3 className="text-[15.5px] font-semibold mb-1">{eintrag.frage}</h3>
            <p className="text-sm text-ink-2 text-pretty">{eintrag.antwort}</p>
            {eintrag.link && (
              <Link
                href={eintrag.link.href}
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 underline-offset-4 hover:underline focus-visible:underline"
              >
                {eintrag.link.text}
                <span aria-hidden="true" className="font-mono">→</span>
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
