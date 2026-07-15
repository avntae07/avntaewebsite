"use client"

import type React from "react"

import { motion, AnimatePresence, useSpring, type Variants } from "framer-motion"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const steps = [
  {
    id: 1,
    title: "Vision Submission",
    tagline: "Step 1",
    description: "Brands or talent share their creative requirements and project scope.",
    accentColor: "#f97316",
    bgColor: "from-[#f97316]/20 via-[#f97316]/10 to-transparent",
  },
  {
    id: 2,
    title: "Curation and Matching",
    tagline: "Step 2",
    description: "Our expert team identifies the most compatible designers and partners.",
    accentColor: "#f59e0b",
    bgColor: "from-[#f59e0b]/20 via-[#f59e0b]/10 to-transparent",
  },
  {
    id: 3,
    title: "Live Atelier Collaboration",
    tagline: "Step 3",
    description: "A private digital space enables direct dialogue, feedback, and refinement.",
    accentColor: "#8A00C4",
    bgColor: "from-[#8A00C4]/20 via-[#8A00C4]/5 to-transparent",
  },
  {
    id: 4,
    title: "Masterpiece Delivery",
    tagline: "Step 4",
    description: "Final materials, documentation, and source files are delivered ready for execution.",
    accentColor: "#00D4FF",
    bgColor: "from-[#00D4FF]/20 via-[#00D4FF]/10 to-transparent",
  },
]

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    scale: 0.9,
    rotateY: direction > 0 ? 15 : -15,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotateY: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 30,
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
    scale: 0.9,
    rotateY: direction > 0 ? -15 : 15,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 30,
    },
  }),
}

export function FlavorCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [[page, direction], setPage] = useState([0, 0])
  const currentStep = steps[currentIndex]

  const rotateX = useSpring(0, { stiffness: 150, damping: 20 })
  const rotateY = useSpring(0, { stiffness: 150, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const x = (e.clientX - centerX) / (rect.width / 2)
    const y = (e.clientY - centerY) / (rect.height / 2)
    rotateY.set(x * 5)
    rotateX.set(-y * 5)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  const paginate = (newDirection: number) => {
    const newIndex = (currentIndex + newDirection + steps.length) % steps.length
    setCurrentIndex(newIndex)
    setPage([page + newDirection, newDirection])
  }

  const nextStep = () => paginate(1)
  const prevStep = () => paginate(-1)

  return (
    <section id="how-it-works" className="relative py-16 bg-white overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-white via-[#8A00C4]/5 to-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        key={currentStep.id}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-center mb-10"
        >
          <motion.span
            className="font-mono text-[#1F2937]/60 text-xs tracking-widest"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            HOW IT WORKS
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-black text-[#1F2937] tracking-tighter mt-2 overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: 80 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
            >
              A curated path from
            </motion.span>{" "}
            <motion.span
              className="inline-block"
              style={{ color: currentStep.accentColor }}
              initial={{ y: 80 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1], delay: 0.1 }}
            >
              brief to delivery
            </motion.span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="flex items-center justify-center gap-6">
            <motion.button
              onClick={prevStep}
              className="hidden md:flex w-12 h-12 rounded-full border-2 border-[#1F2937] items-center justify-center text-[#1F2937] hover:bg-[#1F2937] hover:text-white transition-colors"
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentStep.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative w-full max-w-3xl"
                style={{ perspective: 1000 }}
              >
                <motion.div
                  className={`rounded-3xl p-6 md:p-8 border-2 border-[#1F2937]/10 shadow-xl bg-gradient-to-br ${currentStep.bgColor}`}
                  style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="grid md:grid-cols-2 gap-6 items-center">
                    <motion.div
                      className="relative aspect-[3/4] flex items-center justify-center rounded-2xl bg-white/20"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <div className="text-center">
                        <div className="text-6xl md:text-7xl font-black text-[#1F2937]/20">{currentStep.id}</div>
                        <div className="mt-3 text-sm font-mono uppercase tracking-[0.3em] text-[#1F2937]/60">
                          {currentStep.tagline}
                        </div>
                      </div>
                    </motion.div>

                    <div className="space-y-4">
                      <div>
                        <motion.span
                          className="font-mono text-xs tracking-widest"
                          style={{ color: currentStep.accentColor }}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          {currentStep.tagline}
                        </motion.span>
                        <motion.h3
                          className="text-3xl md:text-4xl font-black text-[#1F2937] tracking-tighter mt-1"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                        >
                          {currentStep.title}
                        </motion.h3>
                      </div>

                      <motion.p
                        className="text-sm text-[#1F2937]/60 font-mono"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                      >
                        {currentStep.description}
                      </motion.p>

                      <motion.div
                        className="flex flex-wrap gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        {["Direct Alignment", "Premium Standards", "Global Collaboration"].map((badge) => (
                          <span
                            key={badge}
                            className="px-2 py-1 bg-white/20 rounded-full text-xs font-mono text-[#8A00C4]/60"
                          >
                            {badge}
                          </span>
                        ))}
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            <motion.button
              onClick={nextStep}
              className="hidden md:flex w-12 h-12 rounded-full border-2 border-[#1F2937] items-center justify-center text-[#1F2937] hover:bg-[#1F2937] hover:text-white transition-colors"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>

          <div className="flex md:hidden justify-center gap-4 mt-6">
            <motion.button
              onClick={prevStep}
              className="w-10 h-10 rounded-full border-2 border-[#1F2937] flex items-center justify-center"
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              onClick={nextStep}
              className="w-10 h-10 rounded-full border-2 border-[#1F2937] flex items-center justify-center"
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
