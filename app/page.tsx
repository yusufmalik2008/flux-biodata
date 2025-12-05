"use client"

import { motion } from "framer-motion"
import Link from "next/link"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-[#FDFBF8] dark:bg-[#111827] text-gray-900 dark:text-gray-200 antialiased font-display selection:bg-[#0D9488]/20">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full px-4 sm:px-8 md:px-16 py-8"
      >
        <nav className="flex justify-between items-center">
          <div className="flex items-center space-x-8">
            <a className="text-xl font-bold text-gray-900 dark:text-white" href="/">
              Flux
            </a>
            <div className="hidden md:flex items-center space-x-6">
              <a
                className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                href="/features"
              >
                Features
              </a>
              <a
                className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                href="/credits"
              >
                About Us
              </a>
              <a
                className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                href="/ending"
              >
                Ending
              </a>
              <Link
                className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                href="/stand"
              >
                Our Philosophy
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <a
              className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              href="credits"
            >
              Yusuf Malik XI-2
            </a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#0D9488] text-white text-sm font-medium px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
              href="#deploy"
            >
              Deploy Now
            </motion.a>
          </div>
        </nav>
      </motion.header>

      {/* Main Content */}
      <main className="flex-grow flex items-center w-full px-4 sm:px-8 md:px-16">
        <div className="w-full max-w-7xl mx-auto py-20 lg:py-24">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Left Column - Heading */}
            <motion.div className="flex flex-col" variants={itemVariants}>
              <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-none text-gray-900 dark:text-white">
                
              </h1>
              <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-none text-gray-900 dark:text-white">
                yusuf malik
              </h1>
              <motion.p
                variants={itemVariants}
                className="mt-8 text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-lg"
              >
                Flux is a global deployment platform designed for developers who demand speed, reliability, and
                simplicity.
              </motion.p>
            </motion.div>

            {/* Right Column - Description */}
            <motion.div
              className="text-base text-gray-600 dark:text-gray-400 space-y-6 pt-2"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.p variants={itemVariants}>
                With a passion for modern web technologies, I provides a seamless experience for building, scaling,
                and managing robust fullstack app development. Go from idea to global production in minutes.
              </motion.p>
              <motion.p variants={itemVariants}>
                We transform complex deployment pipelines into stunning realities, all while sweating the small stuff to
                perfection. Our infrastructure is built to scale with you, from side projects to enterprise-level
                services.
              </motion.p>
            </motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}

