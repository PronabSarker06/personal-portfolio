"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import Link from "next/link"

export interface Project {
  title: string
  description: string
  tags: string[]
  liveUrl?: string
  repoUrl?: string
  year: string
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/30 sm:p-8"
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      {/* Hover glow */}
      <div className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 rounded-xl bg-primary/5" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <span className="text-xs font-mono text-muted-foreground tracking-wider uppercase">
              {project.year}
            </span>
            <h3 className="mt-2 text-xl font-semibold text-foreground tracking-tight">
              {project.title}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {project.repoUrl && (
              <Link
                href={project.repoUrl}
                aria-label={`View ${project.title} source code`}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <Github size={16} />
              </Link>
            )}
            {project.liveUrl && (
              <Link
                href={project.liveUrl}
                aria-label={`View ${project.title} live`}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
              >
                <ExternalLink size={16} />
              </Link>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {/* Tags */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-mono text-primary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom accent line */}
      <motion.div
        className="absolute bottom-0 left-0 h-px bg-primary"
        initial={{ width: "0%" }}
        whileHover={{ width: "100%" }}
        transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
      />
    </motion.article>
  )
}
