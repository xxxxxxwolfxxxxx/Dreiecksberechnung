# KI-Bedienbarkeit: Ergebnisse per Link (freigegeben von Wolf, 18.12.2026)

**Ziel:** Assistenten, die nur HTML abrufen, sollen mit einem Link wie
`/?a=3&b=4&c=5` Ergebnis und Rechenweg bekommen – und wissen, dass es diese Links gibt.

**Nicht-Ziele:** eigene JSON-API, MCP-Server.

**Nachtrag 18.12.2026:** Auf Wolfs Wunsch auch für Kreuzpeilung und Vier-Strich-Peilung
(`lib/navigation/peilung-query.ts`). Fehlende Angaben bleiben leer und werden nie mit den
Beispielwerten des Rechners gemischt.

## Ansätze
- **Server-HTML unter derselben Adresse (gewählt):** ein Link für Menschen und KI.
- JSON-API: zweite Adresse, die Assistenten erst kennen müssten.
- `searchParams` direkt in den Seiten: macht jeden normalen Aufruf dynamisch, also langsamer.

## Aufbau
1. `proxy.ts` leitet Aufrufe mit Rechenwerten intern auf `/ergebnis/<seite>` um. Nötig ist
   ein Proxy statt `rewrites`: Netlifys CDN ignoriert Query-Parameter im Cache-Schlüssel
   statischer Seiten, die Umleitung muss also vor dem Cache passieren.
2. `/ergebnis/[seite]` rendert die vorhandene Seite mit Startwerten aus einem Context.
   Canonical zeigt auf die Hauptadresse.
3. `ShapeInfo` erklärt die Links sichtbar, `/llms.txt` listet sie. Beides aus `lib/rechner-link.ts`.
4. Referenzfiguren-Test über alle Formen, damit keine falschen Ergebnisse ausgeliefert werden.
