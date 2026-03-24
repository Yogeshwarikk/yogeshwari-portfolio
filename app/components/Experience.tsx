"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    role: "Software Trainer",
    company: "Sarva Suthasana",
    location: "Chennai",
    period: "Present",
    current: true,
    points: [
      "Deliver MERN Stack and Python Full Stack training to corporate teams using project-driven methodologies.",
      "Design course curricula, hands-on labs, and capstone projects aligned with industry standards.",
      "Conduct code reviews, debugging workshops, and one-on-one mentoring sessions.",
    ],
    tags: ["MERN Stack", "Python", "Curriculum Design", "Mentoring"],
  },
  {
    role: "Technical Associate",
    company: "Elysium Academy",
    location: "Madurai",
    period: "Aug 2025 – Feb 2026",
    current: false,
    points: [
      "Mentored students in core programming fundamentals and full stack web development.",
      "Facilitated project builds and debugging sessions to strengthen problem-solving skills.",
    ],
    tags: ["Full Stack", "Mentoring", "Problem Solving"],
  },
  {
    role: "Process Engineer",
    company: "Hiya Tech Solution Pvt. Ltd.",
    location: "Madurai",
    period: "June 2024 – July 2025",
    current: false,
    points: [
      "Analyzed production datasets and implemented optimizations to improve efficiency and quality metrics.",
    ],
    tags: ["Data Analysis", "Process Optimization", "Engineering"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="py-32 px-6 bg-paper/[0.01]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-xs tracking-widest text-muted uppercase">03 / Experience</span>
          <div className="h-px flex-1 bg-line" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="font-display text-5xl md:text-6xl font-light text-paper mb-16"
        >
          Where I&apos;ve
          <br />
          <span className="text-paper/30">Worked</span>
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-line md:-translate-x-px" />

          <div className="space-y-0">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15 }}
                className={`relative grid md:grid-cols-2 gap-0 ${i % 2 === 0 ? "" : "md:direction-rtl"}`}
              >
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 top-8 w-3 h-3 -translate-x-1/2 border border-paper/30 bg-ink rotate-45">
                  {exp.current && (
                    <span className="absolute inset-[2px] bg-paper/80" />
                  )}
                </div>

                {/* Content - alternating sides */}
                <div
                  className={`pl-8 md:pl-0 pb-16 ${
                    i % 2 === 0
                      ? "md:pr-16 md:text-right md:col-start-1"
                      : "md:pl-16 md:col-start-2"
                  }`}
                >
                  <div className="glass p-6 hover:bg-paper/5 transition-colors duration-300">
                    {/* Header */}
                    <div className={`flex flex-wrap items-start gap-3 mb-4 ${i % 2 === 0 ? "md:flex-row-reverse md:text-right" : ""}`}>
                      <div>
                        <h3 className="font-display text-2xl font-light text-paper">
                          {exp.role}
                        </h3>
                        <p className="font-mono text-xs text-muted tracking-widest uppercase mt-1">
                          {exp.company} · {exp.location}
                        </p>
                      </div>
                      <div className="ml-auto md:ml-0 flex flex-col items-end">
                        <span className="font-mono text-xs text-muted tracking-wide">
                          {exp.period}
                        </span>
                        {exp.current && (
                          <span className="font-mono text-[9px] tracking-widest uppercase text-paper/60 border border-paper/20 px-2 py-0.5 mt-1">
                            Current
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Points */}
                    <ul className="space-y-2 mb-4">
                      {exp.points.map((point, j) => (
                        <li key={j} className="flex items-start gap-2 text-paper/50 text-sm leading-relaxed">
                          <span className="text-paper/20 mt-1 shrink-0">—</span>
                          {point}
                        </li>
                      ))}
                    </ul>

                    {/* Tags */}
                    <div className={`flex flex-wrap gap-2 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] tracking-widest text-muted uppercase border border-line px-2 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Empty side spacer */}
                <div className={i % 2 === 0 ? "hidden md:block" : "hidden md:block md:col-start-1 md:row-start-1"} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
