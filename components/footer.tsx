"use client"

import { FadeIn } from "@/components/animations/fade-in"

export function Footer() {
  return (
    <FadeIn>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
          <p className="text-xs text-muted-foreground/60">
            Built with Next.js, Tailwind CSS & Framer Motion
          </p>
          <p className="text-xs font-mono text-muted-foreground/40">
            {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </FadeIn>
  )
}
