"use client"

import { motion } from "framer-motion"

export function AnkorLogo() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative flex items-center justify-center"
    >
      {/* Outer metallic ring */}
      <div className="absolute w-40 h-40 md:w-48 md:h-48 rounded-full border border-foreground/30" />
      <div className="absolute w-36 h-36 md:w-44 md:h-44 rounded-full border border-foreground/20" />
      
      {/* Animated glow ring */}
      <motion.div
        className="absolute w-40 h-40 md:w-48 md:h-48 rounded-full"
        style={{
          background: "conic-gradient(from 0deg, transparent 0%, rgba(139, 92, 246, 0.3) 25%, rgba(59, 130, 246, 0.3) 50%, transparent 75%)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Inner circle with logo */}
      <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-background border border-foreground/40 flex items-center justify-center backdrop-blur-sm overflow-hidden">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1773935413807-niMCoSvg4ks7pj7CU3PNDUyu8IKsgb.png"
          alt="ANKOR Logo"
          className="w-[70%] h-auto object-contain invert"
        />
      </div>
    </motion.div>
  )
}
