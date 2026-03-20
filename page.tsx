"use client"

import { motion } from "framer-motion"
import { AnkorLogo } from "@/components/ankor-logo"
import { GlowingButton } from "@/components/glowing-button"
import { SocialAccordion } from "@/components/social-accordion"
import { ProductCarousel } from "@/components/product-carousel"
import { EmailSignup } from "@/components/email-signup"
import {
  DiscordIcon,
  TikTokIcon,
  InstagramIcon,
  YouTubeIcon,
} from "@/components/social-icons"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <motion.h2
      variants={itemVariants}
      className="text-xs md:text-sm font-medium tracking-[0.3em] text-muted-foreground uppercase text-center"
    >
      {children}
    </motion.h2>
  )
}

export default function AnkorPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto px-4 py-12 md:py-20 space-y-16 md:space-y-24"
      >
        {/* Hero Section - Brand Identity */}
        <motion.section
          variants={itemVariants}
          className="flex flex-col items-center gap-8 pt-8"
        >
          <AnkorLogo />
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-[0.15em] text-foreground text-center text-balance">
            THIS IS ANKOR.
          </h1>
        </motion.section>

        {/* Section 1: Comunidad */}
        <motion.section variants={itemVariants} className="space-y-6">
          <SectionTitle>COMUNIDAD</SectionTitle>
          <div className="flex justify-center">
            <GlowingButton href="https://discord.gg/ankor">
              <DiscordIcon className="w-5 h-5" />
              <span className="text-sm tracking-[0.1em]">
                ÚNETE A LA COMUNIDAD EN DISCORD
              </span>
            </GlowingButton>
          </div>
        </motion.section>

        {/* Section 2: ANKOR Content */}
        <motion.section variants={itemVariants} className="space-y-6">
          <SectionTitle>ANKOR CONTENT</SectionTitle>
          <div className="space-y-3">
            {/* TikTok Accordion */}
            <SocialAccordion
              icon={<TikTokIcon className="w-full h-full" />}
              title="TIKTOK"
              subButtons={[
                {
                  icon: <TikTokIcon className="w-full h-full" />,
                  text: "@ankor.inc (ENGLISH)",
                  href: "https://tiktok.com/@ankor.inc",
                },
                {
                  icon: <TikTokIcon className="w-full h-full" />,
                  text: "@ankor.es (ESPAÑOL)",
                  href: "https://tiktok.com/@ankor.es",
                },
              ]}
            />

            {/* Instagram Accordion */}
            <SocialAccordion
              icon={<InstagramIcon className="w-full h-full" />}
              title="INSTAGRAM"
              subButtons={[
                {
                  icon: <InstagramIcon className="w-full h-full" />,
                  text: "@ankor.inc (ENGLISH)",
                  href: "https://instagram.com/ankor.inc",
                },
                {
                  icon: <InstagramIcon className="w-full h-full" />,
                  text: "@ankor.esp (ESPAÑOL)",
                  href: "https://instagram.com/ankor.esp",
                },
              ]}
            />

            {/* YouTube Accordion */}
            <SocialAccordion
              icon={<YouTubeIcon className="w-full h-full" />}
              title="YOUTUBE"
              subButtons={[
                {
                  icon: <YouTubeIcon className="w-full h-full" />,
                  text: "@ankor.english (ENGLISH)",
                  href: "https://youtube.com/@ankor.english",
                },
                {
                  icon: <YouTubeIcon className="w-full h-full" outline />,
                  text: "ankor.español (ESPAÑOL)",
                  href: "https://youtube.com/@ankor.espanol",
                  outline: true,
                },
              ]}
            />
          </div>
        </motion.section>

        {/* Section 3: Store */}
        <motion.section variants={itemVariants} className="space-y-6">
          <SectionTitle>STORE</SectionTitle>
          <ProductCarousel />
        </motion.section>

        {/* Section 4: ANKOR x NEIR Collaboration */}
        <motion.section variants={itemVariants} className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-[0.1em] text-foreground">
              ANKOR x NEIR
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              The most complete mindset collaboration ever seen. ANKOR changes your mindset. NEIR gives you the equipment. NO EXCUSES.
            </p>
          </div>
          <div className="flex justify-center">
            <motion.a
              href="https://neir.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-12 py-4 bg-transparent border border-foreground/40 hover:border-foreground transition-colors duration-300"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="text-sm md:text-base font-bold tracking-[0.2em] text-foreground group-hover:text-foreground/80 transition-colors">
                THIS IS NEIR
              </span>
            </motion.a>
          </div>
        </motion.section>

        {/* Section 5: Email Marketing */}
        <motion.section variants={itemVariants}>
          <EmailSignup />
        </motion.section>

        {/* Footer */}
        <motion.footer
          variants={itemVariants}
          className="text-center pt-8 pb-4 border-t border-foreground/10"
        >
          <p className="text-xs text-muted-foreground tracking-[0.2em]">
            © 2026 ANKOR. ALL RIGHTS RESERVED.
          </p>
        </motion.footer>
      </motion.div>
    </main>
  )
}
