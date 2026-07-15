"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Star, BadgeCheck, Building2, Compass } from "lucide-react"

const roles = [
  {
    icon: Star,
    title: "Designers",
    description: "Visionary creators seeking prestigious global fashion houses.",
    cta: "Explore Talent",
  },
  {
    icon: BadgeCheck,
    title: "Fashion Houses",
    description: "Elite brands searching for top-tier talent and fresh creative direction.",
    cta: "Partner with Us",
  },
  {
    icon: Building2,
    title: "Curators",
    description: "Internal specialists who manage selection, matching, and excellence standards.",
    cta: "Meet the Team",
  },
  {
    icon: Compass,
    title: "Enterprises",
    description: "Global enterprises and luxury houses seeking exceptional creative alignment.",
    cta: "Start a Conversation",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20,
    },
  },
}

export function ActivationsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id)

    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section id="portfolio" className="relative py-16 bg-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#8A00C4]/5 to-white" />
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-center mb-10"
        >
          <motion.span
            className="font-mono text-[#121212]/60 text-xs tracking-widest inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            WHO WE WORK WITH
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-black text-[#1F2937] tracking-tighter mt-2 overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1], delay: 0.2 }}
            >
              Elite partners and
            </motion.span>{" "}
            <motion.span
              className="text-[#8A00C4] inline-block"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1], delay: 0.3 }}
            >
              extraordinary creators
            </motion.span>
          </h2>
          <motion.p
            className="text-sm text-[#1F2937]/60 font-mono mt-2 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            AVNTAE connects visionary talent with the most ambitious fashion entities in the world.
          </motion.p>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {roles.map((role) => (
            <motion.div
              key={role.title}
              variants={itemVariants}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: { type: "spring", stiffness: 400, damping: 17 },
              }}
              className="group bg-white rounded-2xl p-6 cursor-pointer relative overflow-hidden"
            >
                <motion.div
                  className="absolute inset-0 bg-white/0 group-hover:bg-white/95 rounded-2xl pointer-events-none transition-colors duration-300"
                  transition={{ duration: 0.4 }}
                />

              <div className="relative z-10">
                <motion.div
                  className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center mb-4 transition-colors duration-300"
                  whileHover={{ rotate: 10, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <role.icon className="w-5 h-5 text-[#1F2937] transition-colors duration-300" />
                </motion.div>

                <h3 className="text-lg font-black text-[#1F2937] tracking-tight mb-2 transition-colors duration-300">
                  {role.title}
                </h3>
                <p className="text-[#1F2937]/70 font-mono text-xs leading-relaxed mb-4 transition-colors duration-300">
                  {role.description}
                </p>

                <motion.button
                  onClick={() => scrollToSection("#contact")}
                  className="flex items-center gap-2 text-[#8A00C4] font-bold text-xs tracking-wide transition-colors duration-300"
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {role.cta}
                  <motion.svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    initial={{ x: 0 }}
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </motion.svg>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
