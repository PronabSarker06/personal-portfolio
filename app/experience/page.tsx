"use client"

import { Navigation } from "@/components/navigation"
import { TextReveal } from "@/components/animations/text-reveal"
import { FadeIn } from "@/components/animations/fade-in"
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/stagger-children"
import { motion } from "framer-motion"
import { Briefcase, GraduationCap, BookOpen } from "lucide-react"

interface SkillCategory {
  title: string
  skills: string[]
}

interface ExperienceItem {
  role: string
  company: string
  period: string
  description: string
  tags: string[]
}

interface EducationItem {
  degree: string
  institution: string
  period: string
  description?: string
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "Rust", "Go", "SQL"],
  },
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "HTML/CSS",
      "Vue.js",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "GraphQL",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "Docker", "AWS", "Vercel", "Figma", "Linux"],
  },
]

const education: EducationItem[] = [
  {
    degree: "Bachelor of Computer Science Co-op",
    institution: "University of Waterloo",
    period: "Sept 2024 - Present",
    description: "Focused on software engineering, algorithms, and web development.",
  },
]

const experience: ExperienceItem[] = [
  {
    role: "Access Control Administrator",
    company: "Toronto Transit Commission",
    period: "Sept 2025 - April 2026",
    description:
      "Leading frontend architecture and building scalable web applications. Collaborating with cross-functional teams to ship features that impact millions of users.",
    tags: ["DRA", "Microsoft Azure", "CA Service Desk Manager", "Mainframe"],
  },
  {
    role: "Website Developer",
    company: "BrandEQ Group",
    period: "Jun 2023 - Sept 2023",
    description:
      "Built and maintained multiple client-facing applications. Implemented CI/CD pipelines and reduced deployment time by 60%.",
    tags: ["HTML/CSS", "JavaScript", "Figma", "Elementor"],
  }
]

function SkillPill({ skill }: { skill: string }) {
  return (
    <motion.span
      className="inline-flex items-center rounded-lg border border-border bg-secondary/50 px-3 py-1.5 text-sm text-foreground transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
      whileHover={{ scale: 1.05, y: -1 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
    >
      {skill}
    </motion.span>
  )
}

function EducationCard({ item }: { item: EducationItem }) {
  return (
    <div className="group relative flex gap-6">
      {/* Timeline line */}
      <div className="hidden flex-col items-center sm:flex">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-primary transition-colors group-hover:border-primary/50 group-hover:bg-primary/10">
          <BookOpen size={16} />
        </div>
        <div className="w-px flex-1 bg-border" />
      </div>

      {/* Content */}
      <div className="flex-1 pb-12">
        <span className="text-xs font-mono text-primary tracking-wider uppercase">
          {item.period}
        </span>
        <h3 className="mt-1 text-lg font-semibold text-foreground">
          {item.degree}
        </h3>
        <p className="text-sm text-muted-foreground">{item.institution}</p>
        {item.description && (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {item.description}
          </p>
        )}
      </div>
    </div>
  )
}

function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <div className="group relative flex gap-6">
      {/* Timeline line */}
      <div className="hidden flex-col items-center sm:flex">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-primary transition-colors group-hover:border-primary/50 group-hover:bg-primary/10">
          <Briefcase size={16} />
        </div>
        <div className="w-px flex-1 bg-border" />
      </div>

      {/* Content */}
      <div className="flex-1 pb-12">
        <span className="text-xs font-mono text-primary tracking-wider uppercase">
          {item.period}
        </span>
        <h3 className="mt-1 text-lg font-semibold text-foreground">
          {item.role}
        </h3>
        <p className="text-sm text-muted-foreground">{item.company}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-mono text-primary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-5xl px-6 pb-24 pt-32">
        {/* Header */}
        <div className="mb-16">
          <FadeIn>
            <span className="text-sm font-mono text-primary tracking-wider uppercase">
              Background
            </span>
          </FadeIn>
          <TextReveal
            as="h1"
            className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
            delay={0.1}
          >
            Experience & Skills
          </TextReveal>
          <FadeIn delay={0.4}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              My professional journey and the technologies I work with.
            </p>
          </FadeIn>
        </div>

        {/* Experience timeline */}
        <section className="mb-24" aria-labelledby="experience-heading">
          <FadeIn>
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Briefcase size={16} className="text-primary" />
              </div>
              <h2 id="experience-heading" className="text-xl font-semibold text-foreground">
                Experience
              </h2>
            </div>
          </FadeIn>

          <StaggerChildren staggerDelay={0.15}>
            {experience.map((item) => (
              <StaggerItem key={item.period}>
                <ExperienceCard item={item} />
              </StaggerItem>
            ))}
          </StaggerChildren>
        </section>

        {/* Education */}
        <section className="mb-24" aria-labelledby="education-heading">
          <FadeIn>
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <BookOpen size={16} className="text-primary" />
              </div>
              <h2 id="education-heading" className="text-xl font-semibold text-foreground">
                Education
              </h2>
            </div>
          </FadeIn>

          <StaggerChildren staggerDelay={0.15}>
            {education.map((item) => (
              <StaggerItem key={item.period}>
                <EducationCard item={item} />
              </StaggerItem>
            ))}
          </StaggerChildren>
        </section>

        {/* Skills grid */}
        <section aria-labelledby="skills-heading">
          <FadeIn>
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <GraduationCap size={16} className="text-primary" />
              </div>
              <h2 id="skills-heading" className="text-xl font-semibold text-foreground">
                Technical Skills
              </h2>
            </div>
          </FadeIn>

          <StaggerChildren
            className="grid gap-8 sm:grid-cols-2"
            staggerDelay={0.1}
          >
            {skillCategories.map((category) => (
              <StaggerItem key={category.title} className="h-full">
                <div className="h-full rounded-xl border border-border bg-card p-6">
                  <h3 className="mb-4 text-sm font-mono text-muted-foreground tracking-wider uppercase">
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <SkillPill key={skill} skill={skill} />
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </section>
      </main>
    </div>
  )
}
