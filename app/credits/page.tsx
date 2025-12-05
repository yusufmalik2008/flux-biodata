"use client"

import { motion } from "framer-motion"

const credits = [
  "Adcker",
  "Jochi Labs",
  "Sonder",
  "Marianna Von Fedak",
  "Farah Gorayeb",
  "Newol",
  "The Cortége",
  "Future Agency",
  "Salmara Swimwear",
  "Matt Jones Orchestra",
  "Selina Miles",
  "Built By Ross",
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

export default function CreditsPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-white dark:bg-[#0A0A0A]">
      {/* Header */}
      <motion.header
        className="absolute top-0 left-0 right-0 z-10 p-4 sm:p-6 md:p-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="text-sm font-medium tracking-tight text-[#1A1A1A] dark:text-gray-100">
            <p><a href="/">Yusuf Malik / 018</a></p>
          </div>
          <div className="text-sm font-medium tracking-tight text-[#1A1A1A] dark:text-gray-100">
            <p>
              <a href="/">Go <span className="text-red-500">Back</span></a>
            </p>
          </div>
        </div>
      </motion.header>

      {/* Main Credits List */}
      <main className="flex flex-1 items-center justify-center p-4">
        <div className="w-full max-w-7xl">
          <motion.ul
            className="font-display uppercase text-[#1A1A1A] dark:text-gray-100 text-center select-none leading-none -space-y-1 sm:-space-y-2 md:-space-y-3"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {credits.map((credit, index) => (
              <motion.li
                key={credit}
                className={`
                  ${index === 0 && "text-[5vw] sm:text-[4.5vw] md:text-[4vw] lg:text-[3.5vw] font-extrabold"}
                  ${index === 1 && "text-[6vw] sm:text-[5.5vw] md:text-[5vw] lg:text-[4.5vw] font-extrabold"}
                  ${index === 2 && "text-[7vw] sm:text-[6.5vw] md:text-[6vw] lg:text-[5.5vw] font-extrabold"}
                  ${index === 3 && "text-[8vw] sm:text-[7.5vw] md:text-[7vw] lg:text-[6.5vw] font-extrabold"}
                  ${index === 4 && "text-[9vw] sm:text-[8.5vw] md:text-[8vw] lg:text-[7.5vw] font-extrabold"}
                  ${index === 5 && "text-[10vw] sm:text-[9.5vw] md:text-[9vw] lg:text-[8.5vw] font-extrabold"}
                  ${index === 6 && "text-[11vw] sm:text-[10.5vw] md:text-[10vw] lg:text-[9.5vw] font-extrabold"}
                  ${index === 7 && "text-[12vw] sm:text-[11.5vw] md:text-[11vw] lg:text-[10.5vw] font-extrabold"}
                  ${index === 8 && "text-[13vw] sm:text-[12.5vw] md:text-[12vw] lg:text-[11.5vw] font-extrabold"}
                  ${index === 9 && "text-[14vw] sm:text-[13.5vw] md:text-[13vw] lg:text-[12.5vw] font-extrabold"}
                  ${index === 10 && "text-[15vw] sm:text-[14.5vw] md:text-[14vw] lg:text-[13.5vw] font-extrabold"}
                  ${index === 11 && "text-[16vw] sm:text-[15.5vw] md:text-[15vw] lg:text-[14.5vw] font-extrabold"}
                `}
                variants={itemVariants}
              >
                <motion.a className="inline-block" href="#" whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
                  {credit}
                </motion.a>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </main>

      {/* Bottom Right Image with Overlay */}
      <motion.div
        className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 z-10 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-40 lg:h-40 group"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div className="relative w-full h-full">
          <motion.img
            alt="Abstract image of a person's face blurred with motion"
            className="absolute inset-0 w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCddC9L3gleOhe9io682J6rvgdyY8yb1QsJ-LhG61OIGqfG3HEx70lzw4OQKMbqXOsR99ktRawVZmE-vxKIFNT3iuWxTEMXNzpFsPf0J-yIBPzpfWRp8eUTbNvBatfYLNuOa4cunj3fBO5epVIzfnHXjpAh2mG6YiE0F9OjqLkBrtuBG3xQElydmHgFV6jT31hsuC_abmS5ZX5sECzxej2tsOBBeXLiylKdOFSYVxmF0agqa63dycoltygvv75XNsgulmsFzxk4m3A"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="absolute inset-0 flex items-center justify-center p-2 bg-white/80 dark:bg-[#0A0A0A]/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center">
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#1A1A1A] dark:text-gray-200">
                The Art
              </p>
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#1A1A1A] dark:text-gray-200">
                of
              </p>
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#1A1A1A] dark:text-gray-200">
                Hacking
              </p>
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#1A1A1A] dark:text-gray-200">
                Social
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
