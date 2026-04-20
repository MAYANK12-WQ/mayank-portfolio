"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  {
    name: "Generative AI",
    color: "#00d4ff",
    skills: [
      { name: "LLM Fine-tuning",   level: 90 },
      { name: "Prompt Engineering",level: 95 },
      { name: "RAG Systems",       level: 92 },
      { name: "GPT / BERT",        level: 88 },
    ],
  },
  {
    name: "Frameworks",
    color: "#8b5cf6",
    skills: [
      { name: "LangChain",  level: 93 },
      { name: "LlamaIndex", level: 85 },
      { name: "PyTorch",    level: 82 },
      { name: "TensorFlow", level: 80 },
    ],
  },
  {
    name: "Deep Learning",
    color: "#f59e0b",
    skills: [
      { name: "Transformers",     level: 87 },
      { name: "CNNs / RNNs",      level: 84 },
      { name: "Transfer Learning",level: 86 },
      { name: "Vector Databases", level: 88 },
    ],
  },
  {
    name: "Cloud & MLOps",
    color: "#ec4899",
    skills: [
      { name: "AWS ML Services",  level: 82 },
      { name: "Azure AI",         level: 80 },
      { name: "ML Pipelines",     level: 85 },
      { name: "Model Deployment", level: 83 },
    ],
  },
];

const techIcons = [
  { name: "Python",     emoji: "🐍" },
  { name: "PyTorch",    emoji: "🔥" },
  { name: "TensorFlow", emoji: "🧠" },
  { name: "LangChain",  emoji: "🔗" },
  { name: "AWS",        emoji: "☁️" },
  { name: "Azure",      emoji: "💎" },
  { name: "Pinecone",   emoji: "🌲" },
  { name: "Weaviate",   emoji: "🕸️" },
  { name: "Scikit",     emoji: "📊" },
  { name: "Keras",      emoji: "⚡" },
  { name: "Git",        emoji: "🐙" },
  { name: "Docker",     emoji: "🐳" },
];

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm text-slate-300">{name}</span>
        <span className="text-xs font-semibold" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            boxShadow: `0 0 10px ${color}66`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-pad relative overflow-hidden" ref={ref}>
      {/* Subtle background gradient */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{ background: "radial-gradient(ellipse at 80% 50%, #8b5cf611, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 text-sm tracking-widest uppercase font-semibold mb-3">What I Do</p>
          <h2 className="section-heading text-4xl md:text-5xl font-black text-white inline-block">
            Technical Skills
          </h2>
          <p className="text-slate-400 mt-6 max-w-xl mx-auto">
            From raw data to production-grade AI — every layer of the stack.
          </p>
        </motion.div>

        {/* Skill bars grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              className="glass rounded-2xl p-6"
              style={{ border: `1px solid ${cat.color}22`, boxShadow: `0 0 30px ${cat.color}0a` }}
            >
              <h3
                className="text-sm font-bold tracking-widest uppercase mb-5"
                style={{ color: cat.color }}
              >
                {cat.name}
              </h3>
              {cat.skills.map((s, si) => (
                <SkillBar key={s.name} {...s} color={cat.color} delay={ci * 0.1 + si * 0.1} />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Tech icon grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-center"
        >
          <p className="text-slate-500 text-xs tracking-widest uppercase mb-6">Tools & Technologies</p>
          <div className="flex flex-wrap justify-center gap-3">
            {techIcons.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.04 }}
                whileHover={{ scale: 1.15, y: -4 }}
                className="glass neon-border rounded-xl px-4 py-3 flex flex-col items-center gap-1 cursor-default min-w-[70px]"
              >
                <span className="text-xl">{t.emoji}</span>
                <span className="text-xs text-slate-400">{t.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
