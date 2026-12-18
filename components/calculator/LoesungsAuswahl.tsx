import { formatUnit } from '@/lib/format'
import type { Solution } from '@/lib/shapes/types'

interface Props {
  solutions: Solution[]
  activeIdx: number
  unit: string
  onSelect: (idx: number) => void
}

/** Kurzfassung, damit beide Loesungen auch ohne Umschalten lesbar sind. */
function kurzfassung({ values }: Solution, unit: string): string {
  const laenge = (key: string) => `${key} = ${formatUnit(Number(values[key]), unit)}`
  const winkel = (key: string, zeichen: string) => `${zeichen} = ${formatUnit(Number(values[key]), '°')}`

  return [
    laenge('a'), laenge('b'), laenge('c'),
    winkel('alpha', 'α'), winkel('beta', 'β'), winkel('gamma', 'γ'),
    `Fläche = ${formatUnit(Number(values.flaeche), unit, 2)}`,
  ].join(', ')
}

/** Hinweis und Umschalter, wenn zu den Angaben zwei Dreiecke passen. */
export function LoesungsAuswahl({ solutions, activeIdx, unit, onSelect }: Props) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#f4dfb3] bg-[#fff8ea] px-5 py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col">
          <strong className="text-[15px] text-[#6b4300]">Zwei Lösungen möglich</strong>
          <span className="text-[13px] text-[#7a5410]">Zu deinen Werten passen zwei verschiedene Dreiecke.</span>
        </div>
        <div className="flex gap-1 rounded-[11px] border border-[#f4dfb3] bg-white p-[3px]">
          {solutions.map((_, i) => (
            <button
              key={i}
              aria-pressed={i === activeIdx}
              onClick={() => onSelect(i)}
              className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors ${
                i === activeIdx ? 'bg-[#e59a1c] text-white' : 'text-[#7a5410] hover:bg-[#fff8ea]'
              }`}
            >
              Lösung {i + 1}
            </button>
          ))}
        </div>
      </div>
      <ul className="flex flex-col gap-1 text-[13px] text-[#6b4300]">
        {solutions.map((solution, i) => (
          <li key={i}><strong>Lösung {i + 1}:</strong> {kurzfassung(solution, unit)}</li>
        ))}
      </ul>
    </div>
  )
}
