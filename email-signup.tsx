"use client"

import { useState } from "react"
import { motion } from "framer-motion"

export function EmailSignup() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="w-full p-6 md:p-10 bg-secondary/30 border border-foreground/20 rounded-lg backdrop-blur-sm"
    >
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <h3 className="text-xl md:text-2xl font-bold tracking-[0.15em] text-foreground">
          CONVIÉRTETE EN UN INSIDER DE ANKOR
        </h3>
        <p className="text-sm md:text-base text-muted-foreground tracking-wide">
          Desbloquea acceso prioritario a lanzamientos exclusivos, ofertas especiales y contenido detrás de escenas.
        </p>
        
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3 max-w-lg mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Tu correo electrónico"
            required
            className="flex-1 px-4 py-3 bg-input border border-foreground/20 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/50 transition-all"
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-3 bg-foreground text-background font-medium tracking-[0.15em] rounded-lg transition-all hover:bg-foreground/90"
          >
            {submitted ? "ENVIADO" : "ENVIAR"}
          </motion.button>
        </form>
        
        {submitted && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-glow-purple tracking-wide"
          >
            ¡Gracias por suscribirte! Bienvenido a la comunidad ANKOR.
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}
