"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface GlowingButtonProps {
  children: ReactNode
  onClick?: () => void
  href?: string
  className?: string
}

export function GlowingButton({ children, onClick, href, className = "" }: GlowingButtonProps) {
  const Component = href ? motion.a : motion.button
  
  return (
    <div className="relative group">
      {/* Static purple border */}
      <div className="absolute -inset-[2px] rounded-lg bg-[#8B5CF6]" />
      
      {/* Pulsing glow effect - heartbeat every 2 seconds */}
      <motion.div
        className="absolute -inset-[6px] rounded-xl bg-[#8B5CF6]"
        style={{ filter: "blur(12px)" }}
        animate={{
          opacity: [0.2, 0.7, 0.2],
          scale: [0.98, 1.02, 0.98],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Button content */}
      <Component
        href={href}
        onClick={onClick}
        target={href ? "_blank" : undefined}
        rel={href ? "noopener noreferrer" : undefined}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`relative flex items-center justify-center gap-3 px-8 py-4 bg-background/95 backdrop-blur-sm rounded-lg border-0 text-foreground font-medium tracking-wide transition-all ${className}`}
      >
        {children}
      </Component>
    </div>
  )
}
