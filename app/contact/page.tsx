"use client"

import { motion } from "framer-motion"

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

const blurVariants = {
  animate: {
    y: [0, 20, 0],
    transition: { duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
  },
}

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F3F4F6] dark:bg-[#111827] font-display text-[#111827] dark:text-white antialiased">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 p-6 md:p-8"
      >
        <div className="container mx-auto flex justify-between items-center">
          <a className="text-2xl font-bold uppercase" href="#">
            Flux
          </a>
          <button className="bg-[#111827] dark:bg-white text-[#F3F4F6] dark:text-[#111827] px-6 py-3 rounded-full font-semibold text-sm uppercase hover:opacity-90 transition-opacity"> <a href="/">
            Go Back</a>
          </button>
        </div>
      </motion.header>

      <main className="pt-32 pb-16">
        <div className="container mx-auto px-6 md:px-8">
          {/* Hero Section */}
          <motion.div
            className="relative flex flex-col items-center text-center mb-24 md:mb-40"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Background blurs */}
            <motion.div
              className="absolute -top-16 -left-16 w-64 h-64 bg-[#FF4F00]/20 blur-3xl rounded-full opacity-50"
              variants={blurVariants}
              animate="animate"
            />
            <motion.div
              className="absolute -bottom-24 -right-16 w-72 h-72 bg-[#BEFF00]/20 blur-3xl rounded-full opacity-50"
              variants={blurVariants}
              animate="animate"
            />

            {/* Hero Title */}
            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-8xl lg:text-9xl font-extrabold uppercase leading-none tracking-tighter"
            >
              Create <br />
              <span className="font-serif-italic text-[#FF4F00] lowercase">Powerful</span> Projects
            </motion.h1>

            {/* Hero Subtitle */}
            <motion.p variants={itemVariants} className="mt-8 max-w-2xl text-lg text-[#4B5563] dark:text-[#9CA3AF]">
              Flux is the ultimate toolkit for designers and developers to build unforgettable digital experiences. Push
              the boundaries of creativity.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="mt-10 flex items-center gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#FF4F00] text-white px-8 py-4 rounded-full font-bold uppercase text-sm tracking-wide hover:brightness-110 transition-all"
                href="/"
              >
                Start Free Trial
              </motion.a>
              <motion.a
                whileHover={{ x: 4 }}
                className="flex items-center gap-2 text-[#111827] dark:text-white font-semibold group"
                href="/"
              >
                <span>Go Back</span>
                <span className="material-symbols-outlined transition-transform">arrow_forward</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Card Grid */}
          <div className="relative grid grid-cols-12 gap-4 md:gap-6 lg:gap-8 h-[700px] md:h-[800px] lg:h-[900px]">
            {/* Main Card - Flux Core */}
            <motion.div
              initial={{ opacity: 0, rotate: -3 }}
              whileInView={{ opacity: 1, rotate: -3 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="col-span-12 md:col-span-7 row-span-1 bg-[#FF4F00] text-white p-8 rounded-[2rem] flex flex-col justify-between"
              style={{ transform: "rotate(-3deg)" }}
            >
              <div className="flex justify-between items-start">
                <span className="text-sm uppercase">Flux / Core</span>
                <span className="material-symbols-outlined text-5xl">flare</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-none">
                Neue Metana
                <br />
                Next — New
                <br />
                Grotesque
              </h2>
            </motion.div>

            {/* Comic Cat Card */}
            <motion.div
              initial={{ opacity: 0, rotate: 4 }}
              whileInView={{ opacity: 1, rotate: 4 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="absolute top-1/4 right-0 md:right-12 w-2/3 md:w-1/3 h-auto z-10"
              style={{ transform: "rotate(4deg)" }}
            >
              <div className="bg-[#FFD600] text-black p-6 rounded-[2rem] shadow-2xl">
                <div className="flex justify-between items-center text-xs font-bold uppercase">
                  <span>My First Font</span>
                  <span>v1.2</span>
                </div>
                <div className="flex items-end justify-between mt-4">
                  <h3 className="text-5xl md:text-6xl font-black uppercase leading-none">
                    Comic
                    <br />
                    Cat
                  </h3>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="relative w-24 h-24"
                  >
                    <svg
                      className="absolute inset-0 w-full h-full text-black"
                      fill="currentColor"
                      viewBox="0 0 100 100"
                    >
                      <path d="M99.3,47.5C93.4,27.3,77.5,10.6,58.1,3.4c-1.2-0.5-2.6-0.3-3.6,0.6C53.4,4.9,52.8,6.2,53,7.5c1,13.7-2.8,27.1-10.8,37.5 c-3.5-3.6-7.3-6.9-11.5-9.8C25.4,32,19.3,28.8,12.9,25.8c-1.3-0.6-2.8-0.5-4,0.3C7.7,26.9,7,28.1,7,29.4v39.3 c0,15.8,12.8,28.6,28.6,28.6h28.9c15.8,0,28.6-12.8,28.6-28.6C93.1,68.7,96.6,58,99.3,47.5z M35.3,58.1c-2.4,0-4.4-2-4.4-4.4 s2-4.4,4.4-4.4s4.4,2,4.4,4.4S37.7,58.1,35.3,58.1z M52.5,58.1c-2.4,0-4.4-2-4.4-4.4s2-4.4,4.4-4.4s4.4,2,4.4,4.4 S54.9,58.1,52.5,58.1z" />
                    </svg>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Errobis Card */}
            <motion.div
              initial={{ opacity: 0, rotate: -8 }}
              whileInView={{ opacity: 1, rotate: -8 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="absolute bottom-1/4 left-0 md:left-10 w-3/4 md:w-1/2 h-auto z-20"
              style={{ transform: "rotate(-8deg)" }}
            >
              <div className="bg-[#BEFF00] text-black p-8 rounded-[2rem] shadow-2xl">
                <div className="flex justify-between text-xs font-bold uppercase">
                  <span>Copy</span>
                  <span>Sly</span>
                </div>
                <h3 className="text-center text-7xl md:text-8xl font-serif font-bold my-4">Errobis</h3>
                <div className="flex justify-between text-xs font-bold uppercase">
                  <span>Type</span>
                  <span>Work</span>
                </div>
              </div>
            </motion.div>

            {/* Varent Grotesk Card */}
            <motion.div
              initial={{ opacity: 0, rotate: 5 }}
              whileInView={{ opacity: 1, rotate: 5 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="col-span-12 md:col-span-5 md:col-start-8 row-span-1 bg-gradient-to-br from-teal-300 via-purple-300 to-indigo-400 text-black p-8 rounded-[2rem] flex flex-col justify-between"
              style={{ transform: "rotate(5deg)" }}
            >
              <div className="flex justify-between items-start text-xs font-semibold uppercase">
                <span>Varent Design</span>
                <span>FluxType.com</span>
              </div>
              <div>
                <h2 className="text-5xl md:text-7xl font-bold leading-none tracking-tight">
                  Varent
                  <br />
                  Grotesk
                </h2>
                <p className="mt-4 font-semibold">18 Weight + Variable</p>
              </div>
            </motion.div>

            {/* Carousel Card */}
            <motion.div
              initial={{ opacity: 0, rotate: -2 }}
              whileInView={{ opacity: 1, rotate: -2 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute bottom-0 right-0 md:right-1/4 w-3/4 md:w-1/2 h-auto z-30"
              style={{ transform: "rotate(-2deg)" }}
            >
              <div className="bg-[#111827] dark:bg-white text-[#F3F4F6] dark:text-[#111827] p-6 rounded-[2rem] shadow-2xl">
                <div
                  className="relative h-40 bg-cover bg-center rounded"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDFpdwoFtNNeFDEmnH8yytH2teOIlV7jW2b7AgCqdOBR-6SEENeqllSSswTm-knKA2a26PWNekLZ4cy0qaN72k3zLtIWKT-9yITaJSePyrhxiBfSG4qpk4EvPa44RMyjfob0wckU2rYT70X-goLMCmodnxmI1Cb17R8B4dy9-VazFFaq_TLuZld5FkXIUctyU4vXNf8IaITUcwpRD31TuTqlFWLMg1idbvt3yI5O9KSu3TQt97028bA3BlFLCStlgpk4w90ccYyiPo")',
                  }}
                >
                  <img
                    alt="Portrait of a person with creative lighting"
                    className="sr-only"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuABlxZJ3ugb1EtyovXQ1BRFuL9A9MPGFNW1Hd7M-eyS02XtnoOOcjMc8Ia50atKYbbmsKvIe2U0HnPFAJ3-gM7SsqldpxAu_TIzf2SLAHC5bvDP1ep6VKHdnltDgLFYBYRKrKOVwx99CIeEzYWnP27x6Qzi8WP2AP2tqlnz07nSoeIcGHNJJeuQRTcQmDU2xNvtQjXu6D8QlxUIT4wM1HkXdRdYyuSmBDBFPeTkUhEtC00znlXtlXWtzvLI-Ejw0yd47w3tjvsNhTw"
                  />
                </div>
                <div className="pt-6">
                  <p className="text-3xl font-bold leading-tight">Creating Powerful Projects</p>
                  <div className="mt-4 flex justify-between items-center">
                    <div className="flex items-center gap-1.5">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="h-8 w-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                      >
                        <span className="material-symbols-outlined text-lg">chevron_left</span>
                      </motion.button>
                      <span className="w-6 h-6 rounded-full bg-[#FF4F00] flex items-center justify-center text-xs font-bold">
                        1
                      </span>
                      <span className="w-3 h-3 rounded-full border border-white/50"></span>
                      <span className="w-3 h-3 rounded-full border border-white/50"></span>
                      <span className="w-3 h-3 rounded-full border border-white/50"></span>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="h-8 w-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                      >
                        <span className="material-symbols-outlined text-lg">chevron_right</span>
                      </motion.button>
                    </div>
                    <span className="font-bold uppercase tracking-wider">Nov 2024</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mt-24 md:mt-48 pb-8"
      >
        <div className="container mx-auto px-6 md:px-8 text-center text-[#4B5563] dark:text-[#9CA3AF]">
          <p className="text-3xl md:text-5xl lg:text-6xl font-bold uppercase text-[#111827] dark:text-white tracking-tighter">
            Build Better. <span className="text-[#FF4F00]">Faster.</span>
          </p>
          <div className="mt-10 mb-16 h-px bg-[#4B5563]/20 dark:bg-[#9CA3AF]/20"></div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <span className="text-sm">© 2025 Flux Inc. All rights reserved.</span>
            <nav className="flex gap-6">
              <motion.a whileHover={{ color: "#FF4F00" }} className="hover:text-[#FF4F00] transition-colors" href="#">
                Twitter
              </motion.a>
              <motion.a whileHover={{ color: "#FF4F00" }} className="hover:text-[#FF4F00] transition-colors" href="#">
                Instagram
              </motion.a>
              <motion.a whileHover={{ color: "#FF4F00" }} className="hover:text-[#FF4F00] transition-colors" href="#">
                Dribbble
              </motion.a>
            </nav>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}

