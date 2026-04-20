"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10 px-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, #00d4ff05, transparent 60%)" }}
      />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative">
        {/* Brand */}
        <div className="text-center md:text-left">
          <div className="text-2xl font-black tracking-widest gradient-text-cyan mb-1">
            MAYANK SHEKHAR
          </div>
          <p className="text-slate-500 text-xs tracking-widest uppercase">AI/ML Engineer</p>
        </div>

        {/* Center links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-500 tracking-widest uppercase">
          {["About", "Skills", "Work", "Projects", "Education", "Contact"].map((l) => (
            <button
              key={l}
              onClick={() => document.getElementById(l.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
              className="hover:text-cyan-400 transition-colors"
            >
              {l}
            </button>
          ))}
        </div>

        {/* Right */}
        <div className="text-center md:text-right">
          <p className="text-slate-500 text-xs">
            Built with{" "}
            <span className="text-cyan-400">Next.js</span> ·{" "}
            <span className="text-purple-400">Framer Motion</span>
          </p>
          <p className="text-slate-600 text-xs mt-1">© 2026 Mayank Shekhar</p>
        </div>
      </div>

      {/* Bottom glow line */}
      <motion.div
        animate={{ backgroundPosition: ["0% 0%", "200% 0%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, #00d4ff, #8b5cf6, #f59e0b, transparent)",
          backgroundSize: "200% auto",
        }}
      />
    </footer>
  );
}
