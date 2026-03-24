"use client";

export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-line">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-display text-xl font-light text-paper/20">YKK</span>
        <p className="font-mono text-[10px] tracking-widest text-muted uppercase text-center">
          © {new Date().getFullYear()} Yogeshwari K K · Full Stack Developer & Software Trainer
        </p>
        <p className="font-mono text-[10px] tracking-widest text-muted uppercase">
          Chennai, India
        </p>
      </div>
    </footer>
  );
}
