import { NextResponse, type NextRequest } from 'next/server'
import { ergebnisPfad } from '@/lib/ergebnis-seiten'

/**
 * Leitet Aufrufe mit Rechenwerten (z. B. /?a=3&b=4&c=5) intern auf die
 * serverseitig berechnete Seite um. Die Adresse im Browser bleibt gleich.
 *
 * Warum kein `rewrites` in next.config: Netlifys CDN beruecksichtigt
 * Query-Parameter im Cache-Schluessel statischer Seiten nicht. Ohne Proxy
 * (laeuft vor dem Cache) kaeme dort immer der leere Rechner zurueck.
 */
export function proxy(request: NextRequest) {
  const ziel = request.nextUrl.clone()
  ziel.pathname = ergebnisPfad(ziel.pathname)
  return NextResponse.rewrite(ziel)
}

/**
 * Greift nur, wenn ein Rechenwert in der URL steht – normale Aufrufe bleiben
 * statisch. Next.js liest diese Angaben beim Build aus, deshalb muessen es
 * Literale sein; tests/proxy.test.ts prueft sie gegen alle Formen.
 */
export const config = {
  matcher: [
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'q' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'a' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'b' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'c' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'd' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'r' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'h' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'd1' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'd2' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'alpha' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'beta' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'gamma' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'h_a' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'h_b' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'h_c' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'diagonale' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'flaeche' }] },
    { source: '/:seite(dreieck-flaeche|dreieck-seiten|dreieck-umfang|dreieck-winkel|kegel|kreis|kugel|parallelogramm|pyramide|quader|raute|rechteck|trapez|wuerfel|zylinder)?', has: [{ type: 'query', key: 'umfang' }] },
    { source: '/:seite(kreuzpeilung|vier-strich-peilung)', has: [{ type: 'query', key: 'peilungA' }] },
    { source: '/:seite(kreuzpeilung|vier-strich-peilung)', has: [{ type: 'query', key: 'peilunga' }] },
    { source: '/:seite(kreuzpeilung|vier-strich-peilung)', has: [{ type: 'query', key: 'peilungB' }] },
    { source: '/:seite(kreuzpeilung|vier-strich-peilung)', has: [{ type: 'query', key: 'peilungb' }] },
    { source: '/:seite(kreuzpeilung|vier-strich-peilung)', has: [{ type: 'query', key: 'basisrichtung' }] },
    { source: '/:seite(kreuzpeilung|vier-strich-peilung)', has: [{ type: 'query', key: 'basislaenge' }] },
    { source: '/:seite(kreuzpeilung|vier-strich-peilung)', has: [{ type: 'query', key: 'peilung1' }] },
    { source: '/:seite(kreuzpeilung|vier-strich-peilung)', has: [{ type: 'query', key: 'peilung2' }] },
    { source: '/:seite(kreuzpeilung|vier-strich-peilung)', has: [{ type: 'query', key: 'distanz' }] },
    { source: '/:seite(kreuzpeilung|vier-strich-peilung)', has: [{ type: 'query', key: 'fahrt' }] },
    { source: '/:seite(kreuzpeilung|vier-strich-peilung)', has: [{ type: 'query', key: 'dauer' }] },
  ],
}
