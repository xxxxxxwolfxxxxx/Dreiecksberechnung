import { DREIECK_THEMEN } from '@/lib/dreieck-themen'
import { pfadFuerForm } from '@/lib/navigation/pfade'
import { PEILUNGS_ROUTEN } from '@/lib/navigation/routen'
import { LINK_INFOS, beispielPfad, linkFelder } from '@/lib/rechner-link'
import { PEILUNG_EINHEITEN } from '@/lib/navigation/peilung-query'
import { EINHEITEN } from '@/lib/rechner-query'
import { shapeList } from '@/lib/shapes'
import { SITE_URL, absoluteUrl } from '@/lib/site'

function rechnerAbschnitt({ id, label }: { id: string; label: string }): string {
  const felder = linkFelder(id).map(feld => `\`${feld.key}\` (${feld.label})`).join(', ')

  return [
    `### [${label} berechnen](${absoluteUrl(pfadFuerForm(id))})`,
    '',
    `- Parameter: ${felder}`,
    `- Es reicht: ${LINK_INFOS[id].angaben}`,
    `- Beispiel: ${SITE_URL}${beispielPfad(id)}`,
  ].join('\n')
}

/** Inhalt von /llms.txt – Kurzanleitung fuer KI-Assistenten (llmstxt.org). */
export function llmsText(): string {
  return `# Dreieck berechnen

> Kostenlose deutschsprachige Online-Rechner für Geometrie mit Skizze, Formeln und Rechenweg. Ohne Anmeldung.

## Ergebnis per Link abrufen

Werte als URL-Parameter anhängen. Ergebnis und Rechenweg stehen direkt im HTML, JavaScript ist nicht nötig.

- Dezimaltrenner: Punkt oder Komma. Winkel in Grad.
- Geometrie: Winkel kleiner als 180, alle Werte größer als 0.
- \`einheit\` (optional): ${EINHEITEN.join(', ')}. Ohne Angabe cm. Es wird nicht umgerechnet, alle Längen müssen dieselbe Einheit haben.
- Im Dreieck liegt α gegenüber von a, β gegenüber von b und γ gegenüber von c.
- Passen zwei Dreiecke zu den Angaben (zwei Seiten und ein gegenüberliegender Winkel), werden beide Lösungen genannt.

## Rechner

${shapeList.map(rechnerAbschnitt).join('\n\n')}

## Erklärungen zum Dreieck

${DREIECK_THEMEN.map(thema => `- [${thema.h1}](${absoluteUrl(`/${thema.id}`)}): ${thema.linkBeschreibung}`).join('\n')}

## Navigation auf See

Standort und Abstand aus Peilungen. \`einheit\` (optional): ${PEILUNG_EINHEITEN.join(', ')}. Ohne Angabe sm (Seemeilen). Fahrt und Zeit ergeben immer Seemeilen. Nur zum Lernen und Nachrechnen, nicht als alleinige Grundlage für die Navigation.

${PEILUNGS_ROUTEN.map(rechnerAbschnitt).join('\n\n')}
`
}
