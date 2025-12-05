"use client"

import { motion } from "framer-motion"

export default function Footer() {
  const linkVariants = {
    hover: { color: "#FF4F00" },
  }

  return (
    <motion.footer
      className="mt-24 md:mt-48 pb-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: false, amount: 0.3 }}
    >
      <div className="container mx-auto px-6 md:px-8 text-center text-text-light-secondary dark:text-text-dark-secondary font-display">
        <motion.p
          className="text-3xl md:text-5xl lg:text-6xl font-bold uppercase text-text-light-primary dark:text-text-dark-primary tracking-tighter"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false }}
        >
          Build Better. <span className="text-primary">Faster.</span>
        </motion.p>
        <motion.div
          className="mt-10 mb-16 h-px bg-text-light-secondary/20 dark:bg-text-dark-secondary/20"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false }}
          style={{ originX: 0.5 }}
        />
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: false }}
        >
          <span className="text-sm">© 2025 Flux Inc. All rights reserved.</span>
          <nav className="flex gap-6">
            {["Twitter", "Instagram", "Dribbble"].map((link) => (
              <motion.a key={link} className="transition-colors" href="#" variants={linkVariants} whileHover="hover">
                {link}
              </motion.a>
            ))}
          </nav>
        </motion.div>
      </div>
    </motion.footer>
  )
}
