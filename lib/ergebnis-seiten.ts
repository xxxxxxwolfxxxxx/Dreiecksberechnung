import { ERGEBNIS_PRAEFIX, STARTSEITEN_FORM } from '@/lib/navigation/pfade'

/** Oeffentlicher Pfad → interner Pfad, der das Ergebnis im HTML mitliefert. */
export function ergebnisPfad(pathname: string): string {
  return pathname === '/' ? `${ERGEBNIS_PRAEFIX}/${STARTSEITEN_FORM}` : `${ERGEBNIS_PRAEFIX}${pathname}`
}
