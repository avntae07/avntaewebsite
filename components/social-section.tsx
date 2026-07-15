"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const portfolioItems = [
  { title: "Summer Collection 2024", category: "Luxury Wear" },
  { title: "Urban Tech-Vibe", category: "Streetwear" },
  { title: "Eternal Lace", category: "Bridal" },
  { title: "Minimalist Structure", category: "Haute Couture" },
  { title: "Silk Cascades", category: "Evening Wear" },
  { title: "Architectural Silhouettes", category: "Avant-Garde" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
    },
  },
}

export function SocialSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <section id="social" className="relative py-16 bg-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#8A00C4]/5 to-white" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-center mb-10"
        >
          <motion.span
            className="font-mono text-[#8A00C4] text-xs tracking-widest inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            PORTFOLIO HIGHLIGHTS
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-black text-[#1F2937] tracking-tighter mt-2 overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1], delay: 0.2 }}
            >
              Signature work across
            </motion.span>{" "}
            <motion.span
              className="text-[#8A00C4] inline-block"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1], delay: 0.3 }}
            >
              prestige and innovation
            </motion.span>
          </h2>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {portfolioItems.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                y: -6,
                scale: 1.01,
                zIndex: 10,
                transition: { type: "spring", stiffness: 300, damping: 20 },
              }}
              className="relative rounded-2xl overflow-hidden group cursor-pointer bg-white p-6 border border-white/10 shadow-sm"
            >
              <motion.div className="absolute inset-0 bg-white/0 group-hover:bg-white/95 rounded-2xl pointer-events-none transition-colors duration-300" />

              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#8A00C4] font-mono">
                    {item.category}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-base font-black text-[#1F2937] leading-snug">{item.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
