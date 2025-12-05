"use client"

import { motion } from "framer-motion"

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <div className="container mx-auto px-6 md:px-8">
      <motion.div
        className="relative flex flex-col items-center text-center mb-24 md:mb-40"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Animated background blurs */}
        <motion.div
          className="absolute -top-16 -left-16 w-64 h-64 bg-primary/20 blur-3xl rounded-full opacity-50"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-24 -right-16 w-72 h-72 bg-lime-accent/20 blur-3xl rounded-full opacity-50"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.5 }}
        />

        {/* Hero heading */}
        <motion.h1
          className="text-6xl md:text-8xl lg:text-9xl font-extrabold uppercase leading-none tracking-tighter font-display"
          variants={itemVariants}
        >
          Create <br />
          <motion.span
            className="font-serif-italic text-primary lowercase"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Powerful
          </motion.span>{" "}
          Projects
        </motion.h1>

        {/* Description */}
        <motion.p
          className="mt-8 max-w-2xl text-lg text-text-light-secondary dark:text-text-dark-secondary font-display"
          variants={itemVariants}
        >
          Flux is the ultimate toolkit for designers and developers to build unforgettable digital experiences. Push the
          boundaries of creativity.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div className="mt-10 flex items-center gap-4" variants={itemVariants}>
          <motion.a
            className="bg-primary text-white px-8 py-4 rounded-full font-bold uppercase text-sm tracking-wide font-display"
            href="#"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(255, 79, 0, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            Start Free Trial
          </motion.a>
          <motion.a
            className="flex items-center gap-2 text-text-light-primary dark:text-text-dark-primary font-semibold group font-display"
            href="#"
            whileHover={{ x: 8 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <span>Watch Demo</span>
            <motion.span className="material-symbols-outlined transition-transform" animate={{ x: 0 }}>
              arrow_forward
            </motion.span>
          </motion.a>
        </motion.div>
      </motion.div>
    </div>
  )
}
