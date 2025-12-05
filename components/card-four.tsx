"use client"

import { motion } from "framer-motion"

export default function CardFour() {
  return (
    <motion.div
      className="col-span-12 md:col-span-5 md:col-start-8 row-span-1 bg-gradient-to-br from-teal-300 via-purple-300 to-indigo-400 text-black p-8 rounded-large flex flex-col justify-between"
      style={{ transform: "rotate(5deg)" }}
      initial={{ opacity: 0, y: 50, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: 5 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      viewport={{ once: false, amount: 0.3 }}
      whileHover={{
        scale: 1.02,
        rotate: 6,
        boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
      }}
    >
      <motion.div
        className="flex justify-between items-start text-xs font-semibold uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <span>Varent Design</span>
        <span>FluxType.com</span>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        <h2 className="text-5xl md:text-7xl font-bold leading-none tracking-tight font-display">
          Varent
          <br />
          Grotesk
        </h2>
        <p className="mt-4 font-semibold">18 Weight + Variable</p>
      </motion.div>
    </motion.div>
  )
}
