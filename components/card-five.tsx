"use client"

import { motion } from "framer-motion"
import { useState } from "react"

export default function CardFive() {
  const [currentSlide, setCurrentSlide] = useState(1)

  const slideVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
  }

  return (
    <motion.div
      className="absolute bottom-0 right-0 md:right-1/4 w-3/4 md:w-1/2 h-auto z-30"
      style={{ transform: "rotate(-2deg)" }}
      initial={{ opacity: 0, y: 50, rotate: -5 }}
      whileInView={{ opacity: 1, y: 0, rotate: -2 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      viewport={{ once: false, amount: 0.3 }}
      whileHover={{
        scale: 1.05,
        rotate: -1,
        boxShadow: "0 30px 60px rgba(0,0,0,0.25)",
      }}
    >
      <div className="bg-text-light-primary text-background-light p-6 rounded-large shadow-2xl font-display">
        <motion.div
          className="relative h-40 bg-cover bg-center rounded"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDFpdwoFtNNeFDEmnH8yytH2teOIlV7jW2b7AgCqdOBR-6SEENeqllSSswTm-knKA2a26PWNekLZ4cy0qaN72k3zLtIWKT-9yITaJSePyrhxiBfSG4qpk4EvPa44RMyjfob0wckU2rYT70X-goLMCmodnxmI1Cb17R8B4dy9-VazFFaq_TLuZld5FkXIUctyU4vXNf8IaITUcwpRD31TuTqlFWLMg1idbvt3yI5O9KSu3TQt97028bA3BlFLCStlgpk4w90ccYyiPo')",
          }}
          variants={slideVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
        >
          <img
            alt="Portrait of a person with creative lighting"
            className="sr-only"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuABlxZJ3ugb1EtyovXQ1BRFuL9A9MPGFNW1Hd7M-eyS02XtnoOOcjMc8Ia50atKYbbmsKvIe2U0HnPFAJ3-gM7SsqldpxAu_TIzf2SLAHC5bvDP1ep6VKHdnltDgLFYBYRKrKOVwx99CIeEzYWnP27x6Qzi8WP2AP2tqlnz07nSoeIcGHNJJeuQRTcQmDU2xNvtQjXu6D8QlxUIT4wM1HkXdRdYyuSmBDBFPeTkUhEtC00znlXtlXWtzvLI-Ejw0yd47w3tjvsNhTw"
          />
        </motion.div>
        <motion.div className="pt-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          <p className="text-3xl font-bold leading-tight">Creating Powerful Projects</p>
          <div className="mt-4 flex justify-between items-center">
            <div className="flex items-center gap-1.5">
              <motion.button
                className="h-8 w-8 rounded-full border border-white/20 flex items-center justify-center"
                whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentSlide(Math.max(1, currentSlide - 1))}
              >
                <span className="material-symbols-outlined text-lg">chevron_left</span>
              </motion.button>
              <motion.span
                className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-xs font-bold"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.6, repeat: Number.POSITIVE_INFINITY, delay: 0.1 }}
              >
                {currentSlide}
              </motion.span>
              {[2, 3, 4].map((n) => (
                <motion.span
                  key={n}
                  className="w-3 h-3 rounded-full border border-white/50"
                  whileHover={{ scale: 1.2, borderColor: "rgba(255,255,255,1)" }}
                />
              ))}
              <motion.button
                className="h-8 w-8 rounded-full border border-white/20 flex items-center justify-center"
                whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentSlide(Math.min(4, currentSlide + 1))}
              >
                <span className="material-symbols-outlined text-lg">chevron_right</span>
              </motion.button>
            </div>
            <span className="font-bold uppercase tracking-wider">Nov 2024</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
