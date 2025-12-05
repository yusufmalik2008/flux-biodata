"use client"
import { motion } from "framer-motion"

export default function FeaturesPage() {
  return (
    <div className="bg-[#FFFBF2] dark:bg-[#1C1917] text-[#38322D] dark:text-[#E5E1D8] min-h-screen flex items-center justify-center">
      <div className="w-full max-w-screen-2xl mx-auto p-4 sm:p-8 md:p-12 lg:p-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-center">
          {/* Left Column */}
          <motion.div
            className="lg:col-span-3 flex flex-col justify-between h-full py-8 lg:py-0"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="mb-auto">
              <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-none tracking-tight">
                BUILDING
                <br />
                WITH
                <br />
                PURPOSE
              </h1>
            </div>
            <div className="mt-8 lg:mt-0">
              <p className="text-sm tracking-widest text-[#38322D]/70 dark:text-[#E5E1D8]/70"><a href="/">GO HOME</a></p>
            </div>
          </motion.div>

          {/* Center Column - Image */}
          <motion.div
            className="lg:col-span-5 w-full h-[30rem] sm:h-[40rem] lg:h-auto lg:self-stretch"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <img
              alt="A serene, minimalist room with a low wooden table, two tea cups, and a teapot, bathed in soft, natural light."
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHr12bYzb2-8cFY98B7qGeiiqu0u1X94RSl7zdI6Uhy4h2GiEe2rhno6XOU7Jd-LQjySaafVDuOBeUQ5KtwobowyS7RCvgg1w4DdAxX7nQJUlN4SsW6hcXwsJFiymg2XczWSE9J0xXt8qJjrKiEs8ryW1Stk_GEUfoANZxFjMMt7Uc6xd8LGEwGQzLid8SbR1_IGoXWlaO7j5M0B21LF2f-NzoMStEwCK1DOByFfNOrTc8wdbcyp4t0TcPFfRL4WbMASFyrj-BNy0"
            />
          </motion.div>

          {/* Right Column */}
          <motion.div
            className="lg:col-span-4 flex flex-col justify-center space-y-12 lg:space-y-20 h-full py-8 lg:py-0"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div>
              <h2 className="font-bold text-sm tracking-widest mb-4">OUR ORIGINS</h2>
              <div className="space-y-4 text-base leading-relaxed text-[#38322D]/80 dark:text-[#E5E1D8]/80">
                <p>
                  Saisei (再生) was founded with a singular vision: to redefine architecture by harmonizing cutting-edge
                  innovation with the principles of sustainability and tradition. Rooted in Tokyo, our story is one of
                  rebirth—a commitment to building spaces that honor the environment while pushing the boundaries of
                  what's possible in modern design.
                </p>
                <p>
                  Inspired by Japan's blend of cultural heritage and forward-thinking technology, our founding architect
                  sought to challenge conventional practices. Saisei creates living spaces that breathe, adapt, and
                  regenerate—offering both functionality and a lasting positive impact on urban landscapes.
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-bold text-sm tracking-widest mb-6">OUR PHILOSOPHY:</h2>
              <ul className="space-y-3 text-base">
                <li className="border-b border-[#38322D] dark:border-[#78716C] pb-3">Regeneration</li>
                <li className="border-b border-[#38322D] dark:border-[#78716C] pb-3">Innovation</li>
                <li className="border-b border-[#38322D] dark:border-[#78716C] pb-3">Harmony</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
