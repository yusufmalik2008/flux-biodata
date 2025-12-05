"use client"

import { motion } from "framer-motion"

export default function Header() {
  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 p-6 md:p-8"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto flex justify-between items-center">
        <motion.a
          className="text-2xl font-bold uppercase font-display"
          href="#"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          Flux
        </motion.a>
        <motion.button
          className="bg-text-light-primary text-background-light dark:bg-text-dark-primary dark:text-background-dark px-6 py-3 rounded-full font-semibold text-sm uppercase font-display"
          whileHover={{ scale: 1.05, opacity: 0.9 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          Get Started
        </motion.button>
      </div>
    </motion.header>
  )
}
