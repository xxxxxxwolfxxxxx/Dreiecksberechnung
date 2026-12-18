import type { ComponentType } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import * as dreieck from '@/app/page'
import * as dreieckFlaeche from '@/app/dreieck-flaeche/page'
import * as dreieckSeiten from '@/app/dreieck-seiten/page'
import * as dreieckUmfang from '@/app/dreieck-umfang/page'
import * as dreieckWinkel from '@/app/dreieck-winkel/page'
import * as kegel from '@/app/kegel/page'
import * as kreis from '@/app/kreis/page'
import * as kreuzpeilung from '@/app/kreuzpeilung/page'
import * as kugel from '@/app/kugel/page'
import * as parallelogramm from '@/app/parallelogramm/page'
import * as pyramide from '@/app/pyramide/page'
import * as quader from '@/app/quader/page'
import * as raute from '@/app/raute/page'
import * as rechteck from '@/app/rechteck/page'
import * as trapez from '@/app/trapez/page'
import * as vierStrichPeilung from '@/app/vier-strich-peilung/page'
import * as wuerfel from '@/app/wuerfel/page'
import * as zylinder from '@/app/zylinder/page'
import { StartwerteProvider, type Startwerte } from '@/components/calculator/Startwerte'
import { pfadFuerForm } from '@/lib/navigation/pfade'
import { PEILUNG_EINHEITEN, PEILUNG_FELDER, peilungswerteAusQuery } from '@/lib/navigation/peilung-query'
import { einheitAusQuery, werteAusQuery } from '@/lib/rechner-query'
import { shapes } from '@/lib/shapes'

interface Rechnerseite {
  default: ComponentType
  metadata: Metadata
}

const SEITEN = new Map<string, Rechnerseite>(Object.entries({
  dreieck,
  'dreieck-flaeche': dreieckFlaeche,
  'dreieck-seiten': dreieckSeiten,
  'dreieck-umfang': dreieckUmfang,
  'dreieck-winkel': dreieckWinkel,
  kegel,
  kreis,
  kreuzpeilung,
  kugel,
  parallelogramm,
  pyramide,
  quader,
  raute,
  rechteck,
  trapez,
  'vier-strich-peilung': vierStrichPeilung,
  wuerfel,
  zylinder,
}))

interface Props {
  params: Promise<{ seite: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

function zuUrlParams(roh: Record<string, string | string[] | undefined>): URLSearchParams {
  return new URLSearchParams(
    Object.entries(roh).flatMap(([name, wert]) =>
      wert === undefined ? [] : [wert].flat().map(einzeln => [name, einzeln]),
    ),
  )
}

function startwerteFuer(seite: string, query: URLSearchParams): Startwerte {
  if (seite in PEILUNG_FELDER) {
    return {
      werte: peilungswerteAusQuery(seite, query),
      einheit: einheitAusQuery(query, PEILUNG_EINHEITEN),
      ausLink: true,
    }
  }

  // Die Dreieck-Themenseiten enthalten den Dreieck-Rechner
  const shape = shapes[seite] ?? shapes.dreieck
  return { werte: werteAusQuery(shape, query), einheit: einheitAusQuery(query), ausLink: true }
}

/** Canonical zeigt auf die Hauptadresse: Ergebnislinks sollen nicht einzeln in den Index. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { seite } = await params
  return { ...SEITEN.get(seite)?.metadata, alternates: { canonical: pfadFuerForm(seite) } }
}

/**
 * Rechnerseite mit bereits berechnetem Ergebnis im HTML. Wird nicht direkt
 * verlinkt, sondern von proxy.ts fuer Aufrufe wie /quader?a=6&b=4&c=3 genutzt.
 */
export default async function ErgebnisSeite({ params, searchParams }: Props) {
  const { seite } = await params
  const Seite = SEITEN.get(seite)?.default

  if (!Seite) notFound()

  const query = zuUrlParams(await searchParams)

  return (
    <StartwerteProvider startwerte={startwerteFuer(seite, query)}>
      <Seite />
    </StartwerteProvider>
  )
}
