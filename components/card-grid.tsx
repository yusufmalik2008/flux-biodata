"use client"
import type { MotionValue } from "framer-motion"
import CardOne from "./cards/card-one"
import CardTwo from "./cards/card-two"
import CardThree from "./cards/card-three"
import CardFour from "./cards/card-four"
import CardFive from "./cards/card-five"

interface CardGridProps {
  scrollProgress?: MotionValue<number>
}

export default function CardGrid({ scrollProgress }: CardGridProps) {
  return (
    <div className="container mx-auto px-6 md:px-8">
      <div className="relative grid grid-cols-12 gap-4 md:gap-6 lg:gap-8 h-[700px] md:h-[800px] lg:h-[900px]">
        <CardOne />
        <CardTwo />
        <CardThree />
        <CardFour />
        <CardFive />
      </div>
    </div>
  )
}
