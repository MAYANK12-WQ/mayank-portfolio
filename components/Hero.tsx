"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const ParticleCanvas = dynamic(() => import("./ParticleCanvas"), { ssr: false });

const ROLES = [
  "AI/ML Engineer",
  "LLM Fine-tuner",
  "RAG Architect",
  "Multi-Agent Builder",
  "Deep Learning Enthusiast",
];

function Typewriter({ words }: { words: string[] }) {
  const [idx, setIdx]       = useState(0);
  const [text, setText]     = useState("");
  const [deleting, setDel]  = useState(false);
  const [speed, setSpeed]   = useState(80);

  useEffect(() => {
    const full = words[idx];
    const timer = setTimeout(() => {
      if (!deleting) {
        setText(full.slice(0, text.length + 1));
        if (text.length + 1 === full.length) { setSpeed(2200); setDel(true); }
        else setSpeed(80);
      } else {
        setText(full.slice(0, text.length - 1));
        if (text.length === 0) { setDel(false); setIdx((i) => (i + 1) % words.length); setSpeed(400); }
        else setSpeed(40);
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [text, deleting, idx, words, speed]);

  return (
    <span className="text-cyan-400">
      {text}
      <span className="animate-[blink_1s_infinite]" style={{ animationName: "blink" }}>|</span>
    </span>
  );
}

export default function Hero() {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMouse = (e: MouseEvent) => {
      if (!orbRef.current) return;
      const x = (e.clientX / window.innerWidth  - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      orbRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener("mousemove", onMouse);
    return () => window.removeEventListener("mousemove", onMouse);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise"
      style={{ background: "radial-gradient(ellipse at 60% 40%, #0d0d2b 0%, #030308 70%)" }}
    >
      <ParticleCanvas />

      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-10 blur-[120px]"
          style={{ background: "radial-gradient(circle, #8b5cf6, transparent)", animation: "drift 10s ease-in-out infinite" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-10 blur-[100px]"
          style={{ background: "radial-gradient(circle, #00d4ff, transparent)", animation: "drift 14s ease-in-out infinite reverse" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 blur-[140px]"
          style={{ background: "radial-gradient(circle, #f59e0b, transparent)", animation: "drift 18s ease-in-out infinite 3s" }}
        />
      </div>

      {/* Parallax orb */}
      <div
        ref={orbRef}
        className="absolute inset-0 pointer-events-none transition-transform duration-300 ease-out"
      >
        <div
          className="absolute top-20 right-20 w-80 h-80 rounded-full opacity-20 blur-3xl"
          style={{ background: "conic-gradient(from 0deg, #00d4ff, #8b5cf6, #f59e0b, #00d4ff)" }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass neon-border rounded-full px-4 py-2 mb-8 text-sm text-cyan-400 tracking-widest uppercase"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          Available for Opportunities
        </motion.div>

        {/* 3D Calligraphy Name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="mb-4 select-none"
          style={{ perspective: "800px" }}
        >
          {/* SVG calligraphy stroke for MAYANK */}
          <motion.h1
            initial={{ rotateX: 30, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            className="font-black tracking-tighter leading-none"
            style={{
              fontSize: "clamp(3rem, 10vw, 8rem)",
              background: "linear-gradient(135deg, #ffffff 0%, #00d4ff 40%, #8b5cf6 70%, #ffffff 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "none",
              animation: "shimmer 4s linear infinite",
              filter: "drop-shadow(0 0 30px rgba(0,212,255,0.4))",
            }}
          >
            MAYANK
          </motion.h1>

          <motion.h1
            initial={{ rotateX: -30, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
            className="font-black tracking-tighter leading-none"
            style={{
              fontSize: "clamp(3rem, 10vw, 8rem)",
              background: "linear-gradient(135deg, #f59e0b 0%, #ec4899 40%, #8b5cf6 70%, #f59e0b 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "shimmer 4s linear infinite reverse",
              filter: "drop-shadow(0 0 30px rgba(245,158,11,0.4))",
            }}
          >
            SHEKHAR
          </motion.h1>
        </motion.div>

        {/* Calligraphy underline SVG */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
          className="mx-auto mb-8"
          style={{ maxWidth: "600px" }}
        >
          <svg viewBox="0 0 600 40" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00d4ff" stopOpacity="0" />
                <stop offset="30%" stopColor="#00d4ff" />
                <stop offset="70%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 20 20 Q 150 5 300 20 Q 450 35 580 20"
              fill="none"
              stroke="url(#lineGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="2000"
              strokeDashoffset="0"
            />
            <path
              d="M 60 28 Q 200 18 300 25 Q 400 32 540 22"
              fill="none"
              stroke="url(#lineGrad)"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.5"
            />
          </svg>
        </motion.div>

        {/* Typewriter role */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-xl md:text-2xl mb-6 font-light tracking-wide text-slate-300"
        >
          <Typewriter words={ROLES} />
        </motion.p>

        {/* Sub tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed text-base md:text-lg"
        >
          Architecting next-gen AI systems — from LLM fine-tuning to multi-agent pipelines.
          Currently building at{" "}
          <span className="text-cyan-400 font-semibold">Damco Solutions</span> &amp; founding{" "}
          <span className="text-purple-400 font-semibold">Quantum Renaissance</span>.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.07, boxShadow: "0 0 40px rgba(0,212,255,0.5)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3.5 rounded-full font-semibold text-black text-sm tracking-widest uppercase"
            style={{ background: "linear-gradient(135deg, #00d4ff, #8b5cf6)" }}
          >
            View My Work
          </motion.button>

          <motion.a
            href="mailto:mayanksiingh2@gmail.com"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3.5 rounded-full font-semibold text-sm tracking-widest uppercase glass neon-border text-cyan-400 hover:bg-cyan-400/10 transition-all"
          >
            Get In Touch
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="flex items-center justify-center gap-8 md:gap-16 mt-16 flex-wrap"
        >
          {[
            { label: "Years in Tech",  value: "8+" },
            { label: "Certifications", value: "7"  },
            { label: "AI Projects",    value: "15+" },
            { label: "Languages",      value: "3"  },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="text-3xl font-black gradient-text-cyan"
                style={{ filter: "drop-shadow(0 0 10px rgba(0,212,255,0.5))" }}
              >
                {s.value}
              </div>
              <div className="text-xs text-slate-500 tracking-widest uppercase mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-500 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-slate-600 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-cyan-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
