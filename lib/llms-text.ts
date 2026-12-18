import { DREIECK_THEMEN } from '@/lib/dreieck-themen'
import { pfadFuerForm } from '@/lib/navigation/pfade'
import { PEILUNGS_ROUTEN } from '@/lib/navigation/routen'
import { LINK_INFOS, beispielPfad } from '@/lib/rechner-link'
import { EINHEITEN } from '@/lib/rechner-query'
import { shapeList } from '@/lib/shapes'
import { SITE_URL, absoluteUrl } from '@/lib/site'
import type { Shape } from '@/lib/shapes/types'

function formAbschnitt(shape: Shape): string {
  const felder = shape.inputs.map(feld => `\`${feld.key}\` (${feld.label})`).join(', ')

  return [
    `### [${shape.label} berechnen](${absoluteUrl(pfadFuerForm(shape.id))})`,
    '',
    `- Parameter: ${felder}`,
    `- Es reicht: ${LINK_INFOS[shape.id].angaben}`,
    `- Beispiel: ${SITE_URL}${beispielPfad(shape.id)}`,
  ].join('\n')
}

/** Inhalt von /llms.txt – Kurzanleitung fuer KI-Assistenten (llmstxt.org). */
export function llmsText(): string {
  return `# Dreieck berechnen

> Kostenlose deutschsprachige Online-Rechner für Geometrie mit Skizze, Formeln und Rechenweg. Ohne Anmeldung.

## Ergebnis per Link abrufen

Werte als URL-Parameter anhängen. Ergebnis und Rechenweg stehen direkt im HTML, JavaScript ist nicht nötig.

- Dezimaltrenner: Punkt oder Komma. Winkel in Grad, kleiner als 180. Alle Werte größer als 0.
- \`einheit\` (optional): ${EINHEITEN.join(', ')}. Ohne Angabe cm. Es wird nicht umgerechnet, alle Längen müssen dieselbe Einheit haben.
- Im Dreieck liegt α gegenüber von a, β gegenüber von b und γ gegenüber von c.
- Passen zwei Dreiecke zu den Angaben (zwei Seiten und ein gegenüberliegender Winkel), werden beide Lösungen genannt.

## Rechner

${shapeList.map(formAbschnitt).join('\n\n')}

## Erklärungen zum Dreieck

${DREIECK_THEMEN.map(thema => `- [${thema.h1}](${absoluteUrl(`/${thema.id}`)}): ${thema.linkBeschreibung}`).join('\n')}

## Navigation auf See (Eingabe nur im Browser, ohne URL-Parameter)

${PEILUNGS_ROUTEN.map(route => `- [${route.label}](${absoluteUrl(`/${route.id}`)})`).join('\n')}
`
}
