"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM_CONTEXT = `You are Yogeshwari's portfolio assistant. You answer questions about Yogeshwari K K — a Full Stack Developer and Software Trainer based in Chennai, India.

Key facts:
- Name: Yogeshwari K K
- Role: Full Stack Developer | Software Trainer
- Location: Chennai, India
- Education: BSc Computer Science, Kamaraj University, 2024, 80%

Experience:
- Software Trainer at Sarva Suthasana (Current) — MERN Stack and Python training, curriculum design, code reviews
- Technical Associate at Elysium Academy, Madurai (Aug 2025–Feb 2026) — mentoring students
- Process Engineer at Hiya Tech Solution, Madurai (June 2024–July 2025) — data analysis

Skills: React, Next.js, JavaScript, TypeScript, Node.js, Python, Django, Flask, MongoDB, MySQL, PostgreSQL, Git, Docker, Azure

Projects:
1. Cyber AI Sentinel — AI cybersecurity platform (cyberai-sentinel-jocm.vercel.app)
2. CodeForge AI — AI coding assistant (codeforge-ai-9hol.vercel.app)
3. Smart Job Tracker — job application manager (smart-job-tracker-psi.vercel.app)
4. Chennai Bus Pass Checker — MTC bus pass utility (chennai-bus-pass-checker.vercel.app)
5. FixNearMe — location-based service finder (github.com/Yogeshwarikk/fixnearme)
6. SalesNexa — sales data management (github.com/Yogeshwarikk/salesnexa)

Certifications: Infosys Springboard AI Primer, Tech-Funda App Development, SkillUp Python for Beginners

Contact: GitHub (github.com/Yogeshwarikk), LinkedIn (linkedin.com/in/yogeshwarikumaran-k-k)

Be concise, friendly, and helpful. Answer only about Yogeshwari. For unrelated questions, politely redirect.`;

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! 👋 I'm Yogeshwari's portfolio assistant. Ask me anything about her skills, projects, or experience!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          systemContext: SYSTEM_CONTEXT,
        }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply || "Sorry, I couldn't respond right now." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, something went wrong. Please try again!" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: "spring" }}
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 bg-paper text-ink flex items-center justify-center shadow-2xl hover:scale-105 transition-transform ${open ? "hidden" : ""}`}
        aria-label="Open chat"
      >
        <MessageCircle size={22} />
      </motion.button>

      {/* Chat modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] flex flex-col glass-dark shadow-2xl overflow-hidden"
            style={{ height: "480px" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-paper/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-paper/10 flex items-center justify-center">
                  <Bot size={16} className="text-paper/70" />
                </div>
                <div>
                  <p className="font-mono text-xs text-paper tracking-wide">Portfolio Assistant</p>
                  <p className="font-mono text-[9px] text-muted tracking-widest uppercase">Ask me anything</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-muted hover:text-paper transition-colors p-1"
                aria-label="Close chat"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-paper text-ink font-body"
                        : "glass text-paper/80 font-body"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="glass px-4 py-2.5">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-1.5 h-1.5 bg-paper/40 rounded-full"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-paper/10 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask about skills, projects..."
                className="flex-1 bg-paper/5 border border-paper/10 px-3 py-2 text-paper text-xs placeholder-muted/50 focus:outline-none focus:border-paper/30 transition-colors font-mono"
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || loading}
                className="bg-paper text-ink px-3 py-2 hover:bg-paper/90 transition-colors disabled:opacity-40"
                aria-label="Send message"
              >
                <Send size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
