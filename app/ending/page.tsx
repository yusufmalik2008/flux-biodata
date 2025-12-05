"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export default function EndingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <div
      className="flex flex-col min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-200"
      style={{ fontFamily: "var(--font-montserrat, Montserrat, sans-serif)" }}
    >
      {/* Header */}
      <motion.header
        className="w-full px-8 sm:px-12 py-6"
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-4">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
              FX
            </Link>
          </div>
          <div className="hidden sm:flex items-center space-x-2 text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <span>EST</span>
            <span className="font-semibold text-gray-900 dark:text-gray-200">2024</span>
          </div>
          <div className="flex items-center space-x-6">
            <nav className="hidden sm:flex items-center space-x-2 text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">
              <Link href="/" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
                <span>¹</span>HOME
              </Link>
              <span className="mx-1">/</span>
              <Link href="/features" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
                <span>²</span>PRODUCT
              </Link>
              <span className="mx-1">/</span>
              <Link href="/stand" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
                <span>³</span>ABOUT
              </Link>
            </nav>
            <button className="text-gray-900 dark:text-gray-300 hover:text-gray-600 dark:hover:text-gray-400 transition-colors">
              <span className="material-icons-outlined text-5xl">site under progress.</span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 sm:px-8">
        <motion.div
          className="w-full max-w-7xl mx-auto flex-grow flex flex-col justify-center items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="text-[12vw] sm:text-[14vw] md:text-[15vw] lg:text-[16vw] font-medium leading-none tracking-tighter text-gray-900 dark:text-gray-100 relative"
            variants={itemVariants}
            transition={{ duration: 0.8 }}
          >
            FLUX ENDING
            <span className="absolute -top-1 -right-2 sm:-top-2 sm:-right-4 text-4xl sm:text-5xl font-light">.</span>
          </motion.h1>
          <motion.p
            className="self-end text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 mt-2 mr-4"
            variants={itemVariants}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            YUSUF MALIK XI-2
          </motion.p>
        </motion.div>
      </main>

      {/* Footer Image */}
      <motion.footer
        className="w-full h-[40vh] sm:h-[50vh] mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <img
          alt="Clean architectural image of a modern building with a clear blue sky"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdTQeFObficVHJ5dCP0ch4Hn2_UqmhtC7tf0IlSwnii7rem6tC27lFHm8f1IkeCJEQ77HRHjli3sWCN0Yk5Y107aFTlDqiJ_cZ6NTqlvCdSbErzC9CnqO0PBRlCukqxXDDz9BPaagOt8uov3RpezytdD-pANXc3eTl1-DlPkj4wzl7JVapPMgjWq0xHvhxonzAnZq_ivnJ1Ik86uzyC8QZiMbZVtrDlLCP53AxkWaPaVf-p0Q6-umQ24FrUBiC_Q38NfqwRPAXZkI"
        />
      </motion.footer>
    </div>
  )
}
