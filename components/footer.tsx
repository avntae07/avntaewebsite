"use client"

import emailjs from "@emailjs/browser"
import { motion, useInView, type Variants } from "framer-motion"
import { useEffect, useRef, useState, type FormEvent } from "react"
import Link from "next/link"

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
    },
  },
}

export function Footer() {
  const [email, setEmail] = useState("")
  const [isHovering, setIsHovering] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState("")
  const footerRef = useRef(null)
  const isInView = useInView(footerRef, { once: true, margin: "-100px" })

  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

    if (publicKey) {
      emailjs.init({ publicKey })
    }
  }, [])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setStatusMessage("EmailJS is not configured yet.")
      return
    }

    setIsSubmitting(true)
    setStatusMessage("")

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          user_email: email,
        },
        publicKey,
      )
      setStatusMessage("Message sent successfully.")
      setEmail("")
    } catch {
      setStatusMessage("Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const footerLinks = [
    {
      title: "Navigation",
      links: [
        { label: "Home", href: "#hero" },
        { label: "About", href: "#about" },
        { label: "How It Works", href: "#how-it-works" },
        { label: "Portfolio", href: "#portfolio" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "support@avntae.com", href: "mailto:support@avntae.com" },
        { label: "Colombo, Sri Lanka", href: "https://www.google.com/maps/search/Colombo,+Sri+Lanka" },
      ],
    },
    {
      title: "Insights",
      links: [
        { label: "Curated excellence", href: "#about" },
        { label: "Market intelligence", href: "#portfolio" },
        { label: "Creative strategy", href: "#contact" },
      ],
    },
    {
      title: "Values",
      links: [
        { label: "Excellence over volume", href: "#about" },
        { label: "Confidentiality and trust", href: "#contact" },
        { label: "Creative innovation", href: "#portfolio" },
      ],
    },
  ]

  return (
    <footer ref={footerRef} id="contact" className="relative py-16 bg-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#8A00C4]/5 to-white" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-black text-[#1F2937] tracking-tighter leading-[0.9] overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
            >
              Contact
            </motion.span>
            <motion.span
              className="block text-[#8A00C4]"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1], delay: 0.1 }}
            >
              AVNTAE
            </motion.span>
          </h2>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-xl mx-auto mb-12"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <motion.div className="flex-1 relative" whileFocus={{ scale: 1.02 }}>
              <motion.input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="support@avntae.com"
                className="w-full bg-white/5 border-2 border-[#1F2937]/10 rounded-xl px-4 py-3 text-[#1F2937] placeholder:text-[#1F2937]/40 font-mono text-sm focus:outline-none focus:border-[#8A00C4] transition-all duration-300"
                whileFocus={{ borderColor: "#8A00C4" }}
              />
              <motion.div
                className="absolute inset-0 rounded-xl pointer-events-none"
                animate={email.length > 0 ? { boxShadow: "0 0 20px rgba(175,255,0,0.2)" } : { boxShadow: "none" }}
              />
            </motion.div>
            <motion.button
              type="submit"
              className="bg-[#8A00C4] text-white px-6 py-3 rounded-xl font-bold text-sm tracking-wide whitespace-nowrap relative overflow-hidden"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.5 }}
              />
              <motion.span
                className="relative z-10"
                animate={isSubmitting ? { opacity: [1, 0.5, 1] } : {}}
                transition={{ duration: 0.5, repeat: isSubmitting ? Number.POSITIVE_INFINITY : 0 }}
              >
                {isSubmitting ? "Connecting..." : "Contact Us"}
              </motion.span>
            </motion.button>
          </div>
          {statusMessage ? (
            <p className="mt-3 text-center font-mono text-xs text-[#1F2937]/70">{statusMessage}</p>
          ) : null}
          <motion.p
            className="text-[#1F2937]/60 font-mono text-xs mt-2 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Whether you are looking to hire a visionary or showcase your craft, our concierge team is here to assist.
          </motion.p>
        </motion.form>

        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-[#1F2937]/70 font-mono text-xs max-w-xl mx-auto leading-relaxed">
            AVNTAE is an exclusive ecosystem that connects global fashion houses with high-caliber creative minds.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-[#1F2937]/10"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {footerLinks.map((section, sectionIndex) => (
            <motion.div key={section.title} variants={itemVariants}>
              <h4 className="font-bold text-[#1F2937] text-sm mb-3">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((item) => (
                  <li key={item.label}>
                    <motion.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                      <Link
                        href={item.href}
                        className="text-[#1F2937]/70 hover:text-[#8A00C4] font-mono text-xs transition-colors inline-block"
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-[#1F2937]/10 gap-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="text-xl font-medium font-sans text-[#1F2937]">AVNTAE</span>
          </motion.div>

          <p className="text-[#1F2937]/60 font-mono text-xs">© 2026 AVNTAE. All rights reserved.</p>

          <motion.p
            className="text-[#1F2937]/70 font-mono text-xs cursor-pointer"
            onHoverStart={() => setIsHovering(true)}
            onHoverEnd={() => setIsHovering(false)}
            animate={
              isHovering
                ? {
                    rotate: [0, -5, 5, -5, 5, 0],
                    scale: [1, 1.1, 1],
                    color: "#8A00C4",
                  }
                : {
                    rotate: 0,
                    scale: 1,
                    color: "rgba(31,41,55,0.3)",
                  }
            }
            transition={{ duration: 0.5 }}
          >
            curated with intention
          </motion.p>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[15rem] md:text-[30rem] font-black text-white/[0.02] pointer-events-none select-none leading-none"
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        AVNTAE
      </motion.div>
    </footer>
  )
}
