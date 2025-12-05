"use client"

import { motion } from "framer-motion"

export default function CardTwo() {
  return (
    <motion.div
      className="absolute top-1/4 right-0 md:right-12 w-2/3 md:w-1/3 h-auto z-10"
      style={{ transform: "rotate(4deg)" }}
      initial={{ opacity: 0, x: 100, rotate: 10 }}
      whileInView={{ opacity: 1, x: 0, rotate: 4 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      viewport={{ once: false, amount: 0.3 }}
      whileHover={{
        scale: 1.05,
        rotate: 6,
        boxShadow: "0 30px 60px rgba(0,0,0,0.3)",
      }}
    >
      <div className="bg-yellow-accent text-black p-6 rounded-large shadow-2xl font-display">
        <motion.div
          className="flex justify-between items-center text-xs font-bold uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span>My First Font</span>
          <span>v1.2</span>
        </motion.div>
        <motion.div
          className="flex items-end justify-between mt-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-5xl md:text-6xl font-black uppercase leading-none">
            Comic
            <br />
            Cat
          </h3>
          <motion.div
            className="relative w-24 h-24"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
          >
            <svg className="absolute inset-0 w-full h-full text-black" fill="currentColor" viewBox="0 0 100 100">
              <path d="M99.3,47.5C93.4,27.3,77.5,10.6,58.1,3.4c-1.2-0.5-2.6-0.3-3.6,0.6C53.4,4.9,52.8,6.2,53,7.5c1,13.7-2.8,27.1-10.8,37.5 c-3.5-3.6-7.3-6.9-11.5-9.8C25.4,32,19.3,28.8,12.9,25.8c-1.3-0.6-2.8-0.5-4,0.3C7.7,26.9,7,28.1,7,29.4v39.3 c0,15.8,12.8,28.6,28.6,28.6h28.9c15.8,0,28.6-12.8,28.6-28.6C93.1,68.7,96.6,58,99.3,47.5z M35.3,58.1c-2.4,0-4.4-2-4.4-4.4 s2-4.4,4.4-4.4s4.4,2,4.4,4.4S37.7,58.1,35.3,58.1z M52.5,58.1c-2.4,0-4.4-2-4.4-4.4s2-4.4,4.4-4.4s4.4,2,4.4,4.4 S54.9,58.1,52.5,58.1z"></path>
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}
