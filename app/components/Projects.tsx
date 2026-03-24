"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: "01",
    title: "Cyber AI Sentinel",
    tagline: "AI-powered cybersecurity threat detection",
    description:
      "Real-time cybersecurity monitoring platform powered by AI. Detects and analyzes threats, provides intelligent alerts, and visualizes attack patterns with an intuitive dashboard.",
    tech: ["React", "Node.js", "AI/ML", "REST API", "Tailwind CSS"],
    live: "https://cyberai-sentinel-jocm.vercel.app/",
    github: null,
    featured: true,
  },
  {
    id: "02",
    title: "CodeForge AI",
    tagline: "Intelligent coding assistant & dev productivity",
    description:
      "A developer productivity platform with an AI-powered coding assistant. Helps developers write better code faster with intelligent suggestions, code reviews, and documentation generation.",
    tech: ["Next.js", "TypeScript", "OpenAI API", "MongoDB", "Tailwind CSS"],
    live: "https://codeforge-ai-9hol.vercel.app/",
    github: null,
    featured: true,
  },
  {
    id: "03",
    title: "Smart Job Tracker",
    tagline: "Full stack job application manager",
    description:
      "End-to-end job application tracking system. Organize applications by status, set reminders, attach notes, and gain insights into your job search with visual analytics.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Chart.js"],
    live: "https://smart-job-tracker-psi.vercel.app/",
    github: null,
    featured: false,
  },
  {
    id: "04",
    title: "Chennai Bus Pass Checker",
    tagline: "MTC bus pass eligibility utility",
    description:
      "A utility web app for Chennai commuters to verify MTC bus pass eligibility, check validity, and understand the application process — built for real civic utility.",
    tech: ["React", "JavaScript", "CSS", "REST API"],
    live: "https://chennai-bus-pass-checker.vercel.app/",
    github: null,
    featured: false,
  },
  {
    id: "05",
    title: "FixNearMe",
    tagline: "Location-based local service finder",
    description:
      "Connects users with nearby service providers — plumbers, electricians, mechanics and more. Location-aware search with provider profiles, ratings, and direct contact.",
    tech: ["React", "Node.js", "MongoDB", "Geolocation API", "Express"],
    live: null,
    github: "https://github.com/Yogeshwarikk/fixnearme",
    featured: false,
  },
  {
    id: "06",
    title: "SalesNexa",
    tagline: "Sales data management & analytics",
    description:
      "End-to-end sales data management system featuring real-time analytics, reporting dashboards, pipeline management, and performance tracking for sales teams.",
    tech: ["React", "Python", "Django", "PostgreSQL", "Chart.js"],
    live: null,
    github: "https://github.com/Yogeshwarikk/salesnexa",
    featured: false,
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="projects" ref={ref} className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-xs tracking-widest text-muted uppercase">04 / Projects</span>
          <div className="h-px flex-1 bg-line" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="font-display text-5xl md:text-6xl font-light text-paper mb-4"
        >
          Selected
          <br />
          <span className="text-paper/30">Work</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="text-paper/40 mb-16 max-w-lg"
        >
          A curated selection of projects — from AI-powered platforms to civic utilities.
        </motion.p>

        {/* Featured projects (larger) */}
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          {projects.filter((p) => p.featured).map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1 }}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
              className="relative glass p-8 hover:bg-paper/[0.06] transition-all duration-500 group cursor-pointer overflow-hidden"
            >
              {/* Index */}
              <span className="font-display text-7xl font-light text-paper/[0.04] absolute top-4 right-6 select-none group-hover:text-paper/[0.08] transition-colors">
                {project.id}
              </span>

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="font-mono text-[10px] tracking-widest text-muted uppercase block mb-2">
                      {project.tagline}
                    </span>
                    <h3 className="font-display text-3xl font-light text-paper">
                      {project.title}
                    </h3>
                  </div>
                  <motion.div
                    animate={{ rotate: hovered === project.id ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-muted"
                  >
                    <ArrowUpRight size={20} />
                  </motion.div>
                </div>

                <p className="text-paper/40 text-sm leading-relaxed mb-6">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span key={t} className="font-mono text-[10px] tracking-widest text-muted uppercase border border-line px-2 py-1">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 font-mono text-xs text-paper/60 hover:text-paper transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={13} /> Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 font-mono text-xs text-paper/60 hover:text-paper transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github size={13} /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Regular projects (smaller grid) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.filter((p) => !p.featured).map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.08 }}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
              className="glass p-6 hover:bg-paper/[0.06] transition-all duration-500 group relative overflow-hidden"
            >
              <span className="font-display text-5xl font-light text-paper/[0.04] absolute top-2 right-3 select-none">
                {project.id}
              </span>

              <span className="font-mono text-[9px] tracking-widest text-muted uppercase block mb-2">
                {project.tagline}
              </span>
              <h3 className="font-display text-xl font-light text-paper mb-3">{project.title}</h3>
              <p className="text-paper/40 text-xs leading-relaxed mb-4 line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1 mb-4">
                {project.tech.slice(0, 3).map((t) => (
                  <span key={t} className="font-mono text-[9px] tracking-widest text-muted uppercase border border-line px-1.5 py-0.5">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-paper transition-colors"
                    aria-label="Live Demo"
                  >
                    <ExternalLink size={13} />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-paper transition-colors"
                    aria-label="GitHub"
                  >
                    <Github size={13} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
