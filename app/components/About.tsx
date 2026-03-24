"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const highlights = [
  {
    icon: "⬡",
    title: "Full Stack Developer",
    desc: "MERN Stack & Python web development with a focus on clean, scalable architecture.",
  },
  {
    icon: "◈",
    title: "Software Trainer",
    desc: "Delivering corporate training through real-world, project-driven programs at Sarva Suthasana.",
  },
  {
    icon: "◎",
    title: "Problem Solver",
    desc: "Translating complex business requirements into elegant, performant solutions.",
  },
  {
    icon: "◇",
    title: "Mentor",
    desc: "Guiding developers through code reviews, debugging workshops, and one-on-one sessions.",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-xs tracking-widest text-muted uppercase">02 / About</span>
          <div className="h-px flex-1 bg-line" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h2 className="font-display text-5xl md:text-6xl font-light text-paper leading-tight mb-8">
              Developer.
              <br />
              <span className="text-paper/40">Trainer.</span>
              <br />
              Builder.
            </h2>
            <div className="space-y-4 text-paper/60 leading-relaxed">
              <p>
                I&apos;m a Full Stack Developer with hands-on experience building production
                applications using MERN Stack and Python frameworks. I graduated BSc Computer
                Science from Kamaraj University in 2024 with 80%.
              </p>
              <p>
                Currently, I work as a Software Trainer at Sarva Suthasana, where I design
                curricula, deliver training to corporate teams, and run capstone projects
                aligned with industry standards.
              </p>
              <p>
                I&apos;m passionate about writing clean, maintainable code and creating
                learning environments where developers can truly grow.
              </p>
            </div>

            {/* Education badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="mt-8 inline-flex items-center gap-3 glass px-4 py-3"
            >
              <span className="text-paper/40 font-mono text-xs">🎓</span>
              <div>
                <p className="font-mono text-xs text-paper tracking-wide">BSc Computer Science</p>
                <p className="font-mono text-[10px] text-muted tracking-widest uppercase">
                  Kamaraj University · 2024 · 80%
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: highlight cards */}
          <div className="grid grid-cols-2 gap-3">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="glass p-5 hover:bg-paper/5 transition-colors duration-300 group"
              >
                <span className="text-2xl mb-3 block text-paper/30 group-hover:text-paper/60 transition-colors">
                  {h.icon}
                </span>
                <h3 className="font-mono text-xs tracking-widest text-paper uppercase mb-2">
                  {h.title}
                </h3>
                <p className="text-paper/40 text-sm leading-relaxed">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
