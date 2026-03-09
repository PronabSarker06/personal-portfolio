"use client"

import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Footer } from "@/components/footer"
import { CursorGlow } from "@/components/animations/cursor-glow"
import { FadeIn } from "@/components/animations/fade-in"
import { Magnetic } from "@/components/animations/magnetic"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

function QuickLinks() {
  const links = [
    {
      title: "Projects",
      description: "A closer look at the things I’ve built and contributed to",
      href: "/projects",
    },
    {
      title: "Experience",
      description: "My professional journey and the technologies I work with",
      href: "/experience",
    },
  ]

  return (
    <section className="mx-auto max-w-4xl px-6 pb-24">
      <FadeIn>
        <h2 className="mb-8 text-sm font-mono text-muted-foreground tracking-wider uppercase">
          Explore
        </h2>
      </FadeIn>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {links.map((link, i) => (
          <FadeIn key={link.title} delay={0.1 + i * 0.1} className="h-full">
            <Magnetic strength={0.05} className="h-full">
              <Link
                href={link.href}
                className="group flex h-full min-h-[100px] items-center justify-between rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:bg-card/80"
              >
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground">
                    {link.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {link.description}
                  </p>
                </div>
                <ArrowRight
                  size={18}
                  className="ml-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary"
                />
              </Link>
            </Magnetic>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <CursorGlow />
      <Navigation />
      <Hero />
      <QuickLinks />
      <Footer />
    </div>
  )
}
