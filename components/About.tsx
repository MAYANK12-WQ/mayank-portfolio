"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const highlights = [
  { icon: "🧠", label: "AI/ML Engineering", desc: "Building LLM-powered systems from scratch to production" },
  { icon: "🔗", label: "LangChain & LlamaIndex", desc: "End-to-end AI agent and RAG pipeline architecture" },
  { icon: "☁️", label: "Cloud MLOps", desc: "AWS & Azure certified — model deployment at scale" },
  { icon: "🍷", label: "Unique Background", desc: "Sommelier turned AI engineer — creativity meets precision" },
];

export default function About() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-pad" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 text-sm tracking-widest uppercase font-semibold mb-3">Who I Am</p>
          <h2 className="section-heading text-4xl md:text-5xl font-black text-white inline-block">
            About Me
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Avatar placeholder with glow ring */}
            <div className="relative mx-auto lg:mx-0 w-48 h-48 mb-8">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: "conic-gradient(from 0deg, #00d4ff, #8b5cf6, #f59e0b, #ec4899, #00d4ff)",
                  animation: "rotateBorder 4s linear infinite",
                  padding: "2px",
                  borderRadius: "50%",
                }}
              >
                <div
                  className="w-full h-full rounded-full flex items-center justify-center"
                  style={{ background: "#08080f", fontSize: "5rem" }}
                >
                  👨‍💻
                </div>
              </div>
              <div
                className="absolute inset-0 rounded-full blur-xl opacity-40"
                style={{ background: "conic-gradient(from 0deg, #00d4ff, #8b5cf6, #f59e0b)" }}
              />
            </div>

            <h3 className="text-2xl font-bold text-white mb-4">
              Mayank Shekhar
              <span className="text-cyan-400 text-base font-normal ml-3">/ AI/ML Engineer</span>
            </h3>

            <p className="text-slate-300 leading-relaxed mb-5">
              I&apos;m an AI/ML Engineer with a rare combination: a B.Tech in Information Technology,
              dual Master&apos;s degrees in Wine &amp; Spirits Marketing, and deep expertise in
              cutting-edge generative AI. Currently architecting intelligent systems at{" "}
              <span className="text-cyan-400 font-semibold">Damco Solutions</span>.
            </p>

            <p className="text-slate-400 leading-relaxed mb-6">
              My journey from sommelier to AI engineer taught me that pattern recognition,
              precision, and creativity are universal — whether evaluating a Bordeaux blend or
              fine-tuning a transformer model. I build AI agents, RAG systems, and multi-agent
              pipelines that solve real-world problems.
            </p>

            <div className="flex flex-wrap gap-3">
              {["Python", "PyTorch", "LangChain", "RAG", "LLMs", "AWS"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-semibold text-cyan-400 glass neon-border tracking-wider"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-4 mt-8">
              <a
                href="https://linkedin.com/in/mayanksingh-a1b751179"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
              <a
                href="mailto:mayanksiingh2@gmail.com"
                className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email
              </a>
              <a
                href="https://github.com/MAYANK12-WQ"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors text-sm"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
                </svg>
                GitHub
              </a>
            </div>
          </motion.div>

          {/* Right — highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="glass neon-border rounded-2xl p-6 cursor-default group"
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform inline-block">
                  {h.icon}
                </div>
                <h4 className="text-white font-semibold mb-2 text-sm tracking-wide">{h.label}</h4>
                <p className="text-slate-400 text-xs leading-relaxed">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
