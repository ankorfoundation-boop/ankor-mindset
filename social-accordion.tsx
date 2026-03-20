"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

interface SubButton {
  icon: React.ReactNode
  text: string
  href: string
  outline?: boolean
}

interface SocialAccordionProps {
  icon: React.ReactNode
  title: string
  subButtons: SubButton[]
}

export function SocialAccordion({ icon, title, subButtons }: SocialAccordionProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="w-full">
      {/* Master Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="w-full flex items-center justify-between px-6 py-4 bg-secondary/50 backdrop-blur-sm border border-foreground/20 rounded-lg text-foreground font-medium tracking-wide transition-all hover:border-foreground/40 hover:bg-secondary/70"
      >
        <div className="flex items-center gap-4">
          <span className="w-6 h-6">{icon}</span>
          <span className="text-sm md:text-base tracking-[0.15em]">{title}</span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>

      {/* Sub Buttons */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pt-2 space-y-2 pl-4 md:pl-8">
              {subButtons.map((subButton, index) => (
                <motion.a
                  key={index}
                  href={subButton.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  whileHover={{ scale: 1.01, x: 4 }}
                  whileTap={{ scale: 0.99 }}
                  className={`flex items-center gap-4 px-6 py-3 rounded-lg font-medium tracking-wide transition-all ${
                    subButton.outline
                      ? "border border-foreground/30 bg-transparent hover:bg-secondary/30 hover:border-foreground/50"
                      : "bg-secondary/30 border border-foreground/10 hover:bg-secondary/50 hover:border-foreground/30"
                  }`}
                >
                  <span className={`w-5 h-5 ${subButton.outline ? "opacity-60" : ""}`}>
                    {subButton.icon}
                  </span>
                  <span className="text-sm tracking-[0.1em]">{subButton.text}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
