"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    label: "Frontend",
    icon: "◫",
    skills: [
      { name: "React", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "HTML & CSS", level: 92 },
      { name: "Next.js", level: 80 },
      { name: "TypeScript", level: 72 },
    ],
  },
  {
    label: "Backend",
    icon: "◧",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Python", level: 88 },
      { name: "Django", level: 78 },
      { name: "Flask", level: 75 },
      { name: "Express.js", level: 83 },
    ],
  },
  {
    label: "Database",
    icon: "◨",
    skills: [
      { name: "MongoDB", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "PostgreSQL", level: 72 },
    ],
  },
  {
    label: "Tools & Cloud",
    icon: "◩",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Docker", level: 68 },
      { name: "Azure", level: 62 },
      { name: "Vercel", level: 88 },
    ],
  },
];

const certifications = [
  { issuer: "Infosys Springboard", title: "AI Primer", icon: "◈" },
  { issuer: "Tech-Funda", title: "App Development", icon: "◉" },
  { issuer: "SkillUp", title: "Python for Beginners", icon: "◎" },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="py-32 px-6 bg-paper/[0.01]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-xs tracking-widest text-muted uppercase">05 / Skills</span>
          <div className="h-px flex-1 bg-line" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="font-display text-5xl md:text-6xl font-light text-paper mb-16"
        >
          Technical
          <br />
          <span className="text-paper/30">Arsenal</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="glass p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xl text-paper/30">{cat.icon}</span>
                <h3 className="font-mono text-xs tracking-widest text-muted uppercase">{cat.label}</h3>
              </div>

              <div className="space-y-4">
                {cat.skills.map((skill, j) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-mono text-xs text-paper/70">{skill.name}</span>
                      <span className="font-mono text-[10px] text-muted">{skill.level}%</span>
                    </div>
                    <div className="h-px bg-line overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.4 + i * 0.1 + j * 0.05, ease: "easeOut" }}
                        className="h-full bg-paper/40"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-xs tracking-widest text-muted uppercase">Certifications</span>
            <div className="h-px flex-1 bg-line" />
          </div>
          <div className="flex flex-wrap gap-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="glass px-5 py-4 flex items-center gap-3 hover:bg-paper/5 transition-colors"
              >
                <span className="text-lg text-paper/30">{cert.icon}</span>
                <div>
                  <p className="font-mono text-xs text-paper">{cert.title}</p>
                  <p className="font-mono text-[10px] text-muted tracking-widest uppercase">{cert.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
