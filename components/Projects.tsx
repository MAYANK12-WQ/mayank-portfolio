"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    title: "Multi-Agent AI Orchestration Platform",
    emoji: "🤖",
    color: "#00d4ff",
    tags: ["LangChain", "LlamaIndex", "RAG", "Python"],
    desc: "Enterprise multi-agent system with complex reasoning chains, dynamic tool selection, and autonomous task decomposition. Supports 50+ concurrent AI agents with intelligent delegation.",
    highlights: ["50+ concurrent agents", "35% efficiency gain", "Production deployed"],
    github: "https://github.com/MAYANK12-WQ",
  },
  {
    title: "RAG Knowledge Engine",
    emoji: "🔍",
    color: "#8b5cf6",
    tags: ["Pinecone", "Weaviate", "GPT-4", "FastAPI"],
    desc: "Real-time Retrieval Augmented Generation system with hybrid search (dense + sparse), re-ranking, and contextual compression. Processes 1M+ documents with sub-second retrieval.",
    highlights: ["1M+ documents", "<1s retrieval", "Hybrid search"],
    github: "https://github.com/MAYANK12-WQ",
  },
  {
    title: "LLM Fine-tuning Pipeline",
    emoji: "🧬",
    color: "#f59e0b",
    tags: ["PyTorch", "LoRA", "PEFT", "Transformers"],
    desc: "End-to-end LLM fine-tuning infrastructure using LoRA/QLoRA for domain adaptation. Reduced training cost by 70% while achieving SOTA performance on specialized benchmarks.",
    highlights: ["70% cost reduction", "LoRA/QLoRA", "Custom benchmarks"],
    github: "https://github.com/MAYANK12-WQ",
  },
  {
    title: "Quantum Renaissance AI Platform",
    emoji: "⚛️",
    color: "#ec4899",
    tags: ["Next.js", "Claude API", "Framer Motion", "R3F"],
    desc: "Full-stack AI-powered platform for the Quantum Renaissance initiative. Features real-time AI chat, neural network visualization, and avatar generation using latest Claude models.",
    highlights: ["Claude Sonnet", "3D Neural Net", "Live deployment"],
    github: "https://github.com/MAYANK12-WQ",
  },
  {
    title: "Career Intelligence System",
    emoji: "🎯",
    color: "#10b981",
    tags: ["LangGraph", "Groq", "Streamlit", "Agents"],
    desc: "Multi-agent career counseling system with Atlas (research), Compass (strategy), and Envoy (email outreach) agents. Automates PhD application research for 500+ universities.",
    highlights: ["3 specialized agents", "500+ universities", "Auto email outreach"],
    github: "https://github.com/MAYANK12-WQ",
  },
  {
    title: "DrapAI Virtual Try-On",
    emoji: "👗",
    color: "#f97316",
    tags: ["Next.js", "AI Vision", "TypeScript", "Vercel"],
    desc: "AI-powered virtual fashion try-on SaaS. Customers visualize clothing on their avatar before purchase. Integrated with live fashion brand Priya Collections.",
    highlights: ["Live SaaS product", "AI try-on", "Fashion brand integration"],
    github: "https://github.com/MAYANK12-WQ",
  },
];

export default function Projects() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="projects" className="section-pad relative overflow-hidden" ref={ref}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 80% 20%, #8b5cf608, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 text-sm tracking-widest uppercase font-semibold mb-3">What I&apos;ve Built</p>
          <h2 className="section-heading text-4xl md:text-5xl font-black text-white inline-block">
            Projects
          </h2>
          <p className="text-slate-400 mt-6 max-w-xl mx-auto">
            From research to production — systems that push the boundaries of AI.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              whileHover={{ y: -8 }}
              className="glass rounded-2xl p-6 cursor-default relative overflow-hidden group flex flex-col"
              style={{
                border: `1px solid ${hovered === i ? p.color + "44" : p.color + "15"}`,
                boxShadow: hovered === i ? `0 0 40px ${p.color}20` : "none",
                transition: "border-color 0.3s, box-shadow 0.3s",
              }}
            >
              {/* Top glow on hover */}
              <motion.div
                animate={{ opacity: hovered === i ? 1 : 0 }}
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${p.color}, transparent)` }}
              />

              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl group-hover:scale-110 transition-transform">{p.emoji}</span>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-white transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
                  </svg>
                </a>
              </div>

              <h3 className="text-white font-bold text-lg mb-2 leading-snug">{p.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{p.desc}</p>

              {/* Highlights */}
              <div className="flex flex-wrap gap-2 mb-4">
                {p.highlights.map((h) => (
                  <span
                    key={h}
                    className="text-xs px-2 py-0.5 rounded-full font-semibold"
                    style={{ background: p.color + "15", color: p.color }}
                  >
                    ✓ {h}
                  </span>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-0.5 rounded glass text-slate-400 border border-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/MAYANK12-WQ"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 glass neon-border rounded-full px-6 py-3 text-sm text-cyan-400 hover:bg-cyan-400/10 transition-all"
          >
            View All Projects on GitHub
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
