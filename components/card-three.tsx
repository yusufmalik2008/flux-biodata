"use client"

import { motion } from "framer-motion"

export default function CardThree() {
  return (
    <motion.div
      className="absolute bottom-1/4 left-0 md:left-10 w-3/4 md:w-1/2 h-auto z-20"
      style={{ transform: "rotate(-8deg)" }}
      initial={{ opacity: 0, x: -100, rotate: -15 }}
      whileInView={{ opacity: 1, x: 0, rotate: -8 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      viewport={{ once: false, amount: 0.3 }}
      whileHover={{
        scale: 1.05,
        rotate: -6,
        boxShadow: "0 30px 60px rgba(0,0,0,0.2)",
      }}
    >
      <div className="bg-lime-accent text-black p-8 rounded-large shadow-2xl font-display">
        <motion.div
          className="flex justify-between text-xs font-bold uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <span>Copy</span>
          <span>Sly</span>
        </motion.div>
        <motion.h3
          className="text-center text-7xl md:text-8xl font-serif font-bold my-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
        >
          Errobis
        </motion.h3>
        <motion.div
          className="flex justify-between text-xs font-bold uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <span>Type</span>
          <span>Work</span>
        </motion.div>
      </div>
    </motion.div>
  )
}
