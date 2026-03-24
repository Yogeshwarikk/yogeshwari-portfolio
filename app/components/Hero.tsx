"use client";

import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin } from "lucide-react";
import { useEffect, useState } from "react";

const roles = [
  "Full Stack Developer",
  "Software Trainer",
  "MERN Stack Engineer",
  "Python Developer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#f5f5f0 1px, transparent 1px), linear-gradient(90deg, #f5f5f0 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-paper/[0.02] blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto w-full">
        {/* Location badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 mb-10"
        >
          <span className="w-2 h-2 rounded-full bg-paper/60 animate-pulse" />
          <span className="font-mono text-xs tracking-widest text-muted uppercase">
            Chennai, India · Available for Work
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-light text-[clamp(3.5rem,10vw,9rem)] leading-[0.9] tracking-tight text-paper mb-4"
        >
          Yogeshwari
          <br />
          <span className="text-paper/30">K K</span>
        </motion.h1>

        {/* Typewriter role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center gap-3 mb-10"
        >
          <div className="h-px w-12 bg-paper/30" />
          <span className="font-mono text-sm tracking-widest text-muted uppercase min-w-[220px]">
            {displayed}
            <span className="animate-[cursor-blink_1s_step-end_infinite] text-paper/60">|</span>
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="max-w-lg text-paper/50 text-lg font-light leading-relaxed mb-12"
        >
          Building scalable applications, mentoring developers,
          <br className="hidden sm:block" /> and turning complex problems into clean code.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="flex flex-wrap items-center gap-4 mb-16"
        >
          <a
            href="#projects"
            className="group flex items-center gap-3 bg-paper text-ink px-7 py-3 font-mono text-xs tracking-widest uppercase hover:bg-paper/90 transition-all duration-300"
          >
            View Projects
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <a
            href="#contact"
            className="flex items-center gap-3 border border-paper/20 px-7 py-3 font-mono text-xs tracking-widest uppercase hover:border-paper/60 hover:bg-paper/5 transition-all duration-300"
          >
            Get In Touch
          </a>
          <div className="flex items-center gap-3 ml-2">
            <a
              href="https://github.com/Yogeshwarikk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-paper transition-colors p-2"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/yogeshwarikumaran-k-k"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-paper transition-colors p-2"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="flex flex-wrap gap-8"
        >
          {[
            { value: "2+", label: "Years Experience" },
            { value: "6+", label: "Projects Shipped" },
            { value: "MERN+", label: "Stack Expertise" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="font-display text-3xl font-light text-paper">{stat.value}</span>
              <span className="font-mono text-xs text-muted tracking-widest uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
