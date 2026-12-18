/** @jest-environment node */
import { NextRequest } from 'next/server'
import { unstable_doesMiddlewareMatch as passtMatcher } from 'next/experimental/testing/server'
import { config, proxy } from '@/proxy'
import { DREIECK_THEMEN } from '@/lib/dreieck-themen'
import { PEILUNGS_ROUTEN } from '@/lib/navigation/routen'
import { PEILUNG_FELDER } from '@/lib/navigation/peilung-query'
import { pfadFuerForm } from '@/lib/navigation/pfade'
import { shapeList } from '@/lib/shapes'
import { absoluteUrl, SITE_URL } from '@/lib/site'

const greift = (url: string) => passtMatcher({ config, nextConfig: {}, url: `${SITE_URL}${url}` })

describe('proxy', () => {
  test('greift für jedes Eingabefeld jeder Form', () => {
    const fehlend = shapeList.flatMap(shape =>
      shape.inputs.map(feld => `${pfadFuerForm(shape.id)}?${feld.key}=3`).filter(url => !greift(url)),
    )
    expect(fehlend).toEqual([])
  })

  test('greift für jedes Feld der Peilungsrechner, auch kleingeschrieben', () => {
    const fehlend = PEILUNGS_ROUTEN.flatMap(({ id }) =>
      PEILUNG_FELDER[id]
        .flatMap(({ key }) => [key, key.toLowerCase()])
        .map(key => `/${id}?${key}=3`)
        .filter(url => !greift(url)),
    )
    expect(fehlend).toEqual([])
  })

  test('greift für freie Ausdrücke und die Dreieck-Themenseiten', () => {
    expect(greift('/?q=a%3D3')).toBe(true)
    for (const { id } of DREIECK_THEMEN) expect(greift(`/${id}?a=3`)).toBe(true)
  })

  test('lässt normale Aufrufe und fremde Seiten statisch', () => {
    for (const url of ['/', '/quader', '/?utm_source=x', '/?gclid=1', '/impressum?a=3', '/llms.txt?a=3']) {
      expect([url, greift(url)]).toEqual([url, false])
    }
    for (const { id } of PEILUNGS_ROUTEN) expect(greift(`/${id}?a=3`)).toBe(false)
  })

  test('leitet intern um und behält die Werte', () => {
    const ziel = (pfad: string) =>
      proxy(new NextRequest(`${SITE_URL}${pfad}`)).headers.get('x-middleware-rewrite')

    expect(ziel('/?a=3&b=4&c=5')).toBe(absoluteUrl('/ergebnis/dreieck?a=3&b=4&c=5'))
    expect(ziel('/quader?a=6')).toBe(absoluteUrl('/ergebnis/quader?a=6'))
  })
})
