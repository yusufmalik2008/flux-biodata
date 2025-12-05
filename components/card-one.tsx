"use client"

import { motion } from "framer-motion"

export default function CardOne() {
  return (
    <motion.div
      className="col-span-12 md:col-span-7 row-span-1 bg-primary text-white p-8 rounded-large flex flex-col justify-between"
      style={{ transform: "rotate(-3deg)" }}
      initial={{ opacity: 0, y: 50, rotate: -10 }}
      whileInView={{ opacity: 1, y: 0, rotate: -3 }}
      transition={{ duration: 0.8, delay: 0.1 }}
      viewport={{ once: false, amount: 0.3 }}
      whileHover={{
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
        rotate: -2,
      }}
    >
      <div className="flex justify-between items-start">
        <span className="text-sm uppercase font-display">Flux / Core</span>
        <span className="material-symbols-outlined text-5xl">flare</span>
      </div>
      <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-none font-display">
        Neue Metana
        <br />
        Next — New
        <br />
        Grotesque
      </h2>
    </motion.div>
  )
}
