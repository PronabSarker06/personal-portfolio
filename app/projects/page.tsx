"use client"

import { Navigation } from "@/components/navigation"
import { TextReveal } from "@/components/animations/text-reveal"
import { FadeIn } from "@/components/animations/fade-in"
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/stagger-children"
import { ProjectCard, type Project } from "@/components/project-card"

const projects: Project[] = [
  {
    title: "Chess",
    description:
      "A fully functional chess game built in C++ using OOP and design patterns. Features board customization, X11 graphics, and computer opponents that use real chess strategies.",
    tags: ["C++", "X11", "Design Patterns", "Game Development"],
    repoUrl: "https://github.com/PronabSarker06/chess",
    year: "2025",
  },
  {
    title: "StudyBuddy",
    description:
      "A study app that uses AI to generate quizzes and flashcards from your material, while tracking attention and hydration through face and hand landmarking. Includes a built-in timer to structure your sessions and maximize productivity.",
    tags: ["Python", "Productivity", "AI", "MediaPipe"],
    repoUrl: "https://github.com/PronabSarker06/study-buddy",
    year: "2025",
  },
  {
    title: "Surplus",
    description:
      "A VSCode extension for managing tasks, tracking expenses, and monitoring investments without leaving your editor. Features intelligent alerts and seamless integrations to keep your finances and productivity in one place.",
    tags: ["VSCode Extension", "TypeScript", "Finance", "Productivity"],
    repoUrl: "https://github.com/PronabSarker06/Surplus",
    year: "2024",
  },
  {
    title: "Project Delta",
    description:
      "A design system and component library used across multiple products. Built with accessibility and performance as core principles.",
    tags: ["React", "Storybook", "CSS Modules", "Testing Library"],
    repoUrl: "#",
    year: "2024",
  },
  {
    title: "Project Epsilon",
    description:
      "An AI-powered search engine for internal documentation. Uses embeddings and semantic search to surface relevant results instantly.",
    tags: ["Python", "FastAPI", "OpenAI", "Vector DB"],
    repoUrl: "#",
    year: "2024",
  },
  {
    title: "Project Zeta",
    description:
      "A real-time dashboard for monitoring infrastructure metrics. Features WebSocket connections, custom alerting, and exportable reports.",
    tags: ["Next.js", "WebSocket", "D3.js", "Redis"],
    repoUrl: "#",
    year: "2024",
  },
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-5xl px-6 pb-24 pt-32">
        {/* Header */}
        <div className="mb-16">
          <FadeIn>
            <span className="text-sm font-mono text-primary tracking-wider uppercase">
              Work
            </span>
          </FadeIn>
          <TextReveal
            as="h1"
            className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
            delay={0.1}
          >
            Selected Projects
          </TextReveal>
          <FadeIn delay={0.4}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              A collection of projects I have built. Each one represents a
              challenge tackled and a lesson learned.
            </p>
          </FadeIn>
        </div>

        {/* Project grid */}
        <StaggerChildren className="grid gap-6 md:grid-cols-2" staggerDelay={0.1}>
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerChildren>

        {/* More coming */}
        <FadeIn delay={0.3} className="mt-16 text-center">
          <p className="text-sm font-mono text-muted-foreground/60 tracking-wide">
            More projects coming soon!
          </p>
        </FadeIn>
      </main>
    </div>
  )
}
