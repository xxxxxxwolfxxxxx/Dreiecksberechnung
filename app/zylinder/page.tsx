import type { Metadata } from 'next'
import { ShapeCalculator } from '@/components/calculator/ShapeCalculator'
import { AdSlot } from '@/components/AdSlot'
import { MoreShapes } from '@/components/MoreShapes'
import { RechnerSchema } from '@/components/RechnerSchema'
import { ShapeInfo } from '@/components/ShapeInfo'
import { ZylinderMantelflaeche } from '@/components/ZylinderMantelflaeche'

export const metadata: Metadata = {
  title: 'Zylinder berechnen – Mantelfläche, Volumen & Oberfläche',
  description: 'Zylinder online berechnen: Mantelfläche, Volumen und Oberfläche aus Radius und Höhe – Formel auch mit Durchmesser, Rohr-Beispiel und Rechenweg.',
}

export default function ZylinderPage() {
  return (
    <>
      <RechnerSchema
        name="Zylinder berechnen"
        description="Zylinder online berechnen: Mantelfläche, Volumen und Oberfläche aus Radius und Höhe."
        path="/zylinder"
        matheThemen={['Geometry']}
      />
      <ShapeCalculator shapeId="zylinder" />
      <AdSlot slot="1508045799" format="horizontal" />
      <ZylinderMantelflaeche />
      <ShapeInfo shapeId="zylinder" />
      <MoreShapes currentId="zylinder" />
      <AdSlot slot="4403201248" format="horizontal" className="mt-6" />
    </>
  )
}
