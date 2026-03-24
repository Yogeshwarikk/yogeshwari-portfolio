"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Github, Linkedin, Send, CheckCircle, AlertCircle } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }

    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" ref={ref} className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-xs tracking-widest text-muted uppercase">06 / Contact</span>
          <div className="h-px flex-1 bg-line" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            <h2 className="font-display text-5xl md:text-6xl font-light text-paper leading-tight mb-6">
              Let&apos;s Build
              <br />
              <span className="text-paper/30">Something</span>
            </h2>
            <p className="text-paper/50 leading-relaxed mb-10 max-w-sm">
              Whether it&apos;s a project collaboration, training inquiry, or just a hello —
              I&apos;d love to hear from you.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:yogeshwarikk@gmail.com"
                className="flex items-center gap-3 text-paper/60 hover:text-paper transition-colors group"
              >
                <span className="font-mono text-xs tracking-widest text-muted uppercase w-16">Email</span>
                <span className="group-hover:underline">yogeshwarikk@gmail.com</span>
              </a>
              <a
                href="tel:+919047835089"
                className="flex items-center gap-3 text-paper/60 hover:text-paper transition-colors group"
              >
                <span className="font-mono text-xs tracking-widest text-muted uppercase w-16">Phone</span>
                <span>+91 90478-35089</span>
              </a>
            </div>

            <div className="flex gap-4 mt-10">
              <a
                href="https://github.com/Yogeshwarikk"
                target="_blank"
                rel="noopener noreferrer"
                className="glass px-5 py-3 flex items-center gap-2 text-muted hover:text-paper hover:bg-paper/5 transition-all font-mono text-xs tracking-widest uppercase"
              >
                <Github size={14} /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/yogeshwarikumaran-k-k"
                target="_blank"
                rel="noopener noreferrer"
                className="glass px-5 py-3 flex items-center gap-2 text-muted hover:text-paper hover:bg-paper/5 transition-all font-mono text-xs tracking-widest uppercase"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass p-8 space-y-6">
              <div>
                <label className="font-mono text-[10px] tracking-widest text-muted uppercase block mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  placeholder="Your name"
                  className="w-full bg-transparent border-b border-line py-2 text-paper placeholder-muted/40 focus:outline-none focus:border-paper/40 transition-colors font-body text-sm"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] tracking-widest text-muted uppercase block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  placeholder="your@email.com"
                  className="w-full bg-transparent border-b border-line py-2 text-paper placeholder-muted/40 focus:outline-none focus:border-paper/40 transition-colors font-body text-sm"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] tracking-widest text-muted uppercase block mb-2">
                  Message
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full bg-transparent border-b border-line py-2 text-paper placeholder-muted/40 focus:outline-none focus:border-paper/40 transition-colors font-body text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full flex items-center justify-center gap-2 bg-paper text-ink py-3 font-mono text-xs tracking-widest uppercase hover:bg-paper/90 transition-all disabled:opacity-50"
              >
                {status === "loading" ? (
                  <>Sending...</>
                ) : status === "success" ? (
                  <><CheckCircle size={14} /> Message Sent!</>
                ) : status === "error" ? (
                  <><AlertCircle size={14} /> Try Again</>
                ) : (
                  <><Send size={14} /> Send Message</>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
