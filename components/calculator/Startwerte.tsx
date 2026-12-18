'use client'
import { createContext, useContext, type ReactNode } from 'react'

export interface Startwerte {
  werte: Partial<Record<string, number>>
  einheit?: string
  /** Gesetzt, wenn die Werte aus einem Link stammen – dann keine Beispielwerte ergaenzen. */
  ausLink?: boolean
}

const KEINE: Startwerte = { werte: {} }
const StartwerteContext = createContext<Startwerte>(KEINE)

/**
 * Reicht Werte aus der URL schon beim Server-Rendern an den Rechner durch,
 * damit das Ergebnis auch ohne JavaScript im HTML steht.
 */
export function StartwerteProvider({ startwerte, children }: { startwerte: Startwerte; children: ReactNode }) {
  return <StartwerteContext.Provider value={startwerte}>{children}</StartwerteContext.Provider>
}

export function useStartwerte(): Startwerte {
  return useContext(StartwerteContext)
}
