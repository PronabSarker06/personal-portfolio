"use client"

import { motion } from "framer-motion"
import { TextReveal } from "@/components/animations/text-reveal"
import { FadeIn } from "@/components/animations/fade-in"
import { Magnetic } from "@/components/animations/magnetic"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"

function FloatingOrb({ className }: { className: string }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl opacity-20 ${className}`}
      animate={{
        y: [0, -20, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  )
}

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      {/* Background orbs */}
      <FloatingOrb className="left-1/4 top-1/4 h-96 w-96 bg-primary/30" />
      <FloatingOrb className="-right-20 bottom-1/4 h-72 w-72 bg-primary/20" />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Status line */}
        <FadeIn delay={0.2}>
          <div className="mb-8 flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="text-sm font-mono text-muted-foreground tracking-wide">
              Available for work starting Fall 2026
            </span>
          </div>
        </FadeIn>

        {/* Name */}
        <TextReveal
          as="h1"
          className="text-5xl font-bold tracking-tight text-foreground sm:text-7xl lg:text-8xl"
          delay={0.3}
        >
          Pronab Sarker
        </TextReveal>

        {/* Title */}
        <TextReveal
          as="h2"
          className="mt-4 text-2xl font-light tracking-wide text-primary sm:text-3xl lg:text-4xl text-glow"
          delay={0.6}
        >
          Developer & Creator
        </TextReveal>

        {/* Description */}
        <FadeIn delay={0.9} className="mt-8 max-w-2xl">
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            I build reliable software with a focus on clean code, solid fundamentals, and hands‑on experience from co‑op roles.
          </p>
        </FadeIn>

        {/* Social links */}
        <FadeIn delay={1.1} className="mt-10 flex items-center gap-4">
          {[
            { icon: Github, href: "https://github.com/PronabSarker06", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/psarker06/", label: "LinkedIn" },
            { icon: Mail, href: "mailto:pronabsarker06@gmail.com", label: "Email" },
          ].map((social) => (
            <Magnetic key={social.label} strength={0.2}>
              <Link
                href={social.href}
                aria-label={social.label}
                className="group flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-secondary/50 text-muted-foreground transition-all hover:border-primary/50 hover:text-primary hover:glow-purple"
              >
                <social.icon size={18} />
              </Link>
            </Magnetic>
          ))}
        </FadeIn>

        {/* Scroll indicator - hidden on mobile */}
        <FadeIn delay={1.4} className="mt-16 hidden items-center justify-center sm:flex sm:mt-24">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs font-mono text-muted-foreground/60 tracking-widest uppercase">
              Scroll
            </span>
            <ArrowDown size={14} className="text-muted-foreground/40" />
          </motion.div>
        </FadeIn>
      </div>
    </section>
  )
}
