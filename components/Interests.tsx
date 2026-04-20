"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const interests = [
  { label: "Natural Language Processing", emoji: "💬", color: "#00d4ff" },
  { label: "Computer Vision",             emoji: "👁️", color: "#8b5cf6" },
  { label: "Generative AI",               emoji: "🎨", color: "#f59e0b" },
  { label: "AI Agent Systems",            emoji: "🤖", color: "#ec4899" },
  { label: "Data Visualization",          emoji: "📊", color: "#10b981" },
  { label: "Robotics",                    emoji: "🦾", color: "#00d4ff" },
  { label: "Quantum Computing",           emoji: "⚛️", color: "#8b5cf6" },
  { label: "Ethical AI",                  emoji: "⚖️", color: "#f59e0b" },
  { label: "Music Composition",           emoji: "🎵", color: "#ec4899" },
  { label: "Sports Analytics",            emoji: "⚽", color: "#10b981" },
  { label: "Competitive Programming",     emoji: "💻", color: "#00d4ff" },
];

export default function Interests() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <p className="text-slate-500 text-xs tracking-widest uppercase mb-2">Passions & Interests</p>
          <h3 className="text-2xl font-bold text-white">What Drives Me</h3>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3">
          {interests.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.04 }}
              whileHover={{ scale: 1.08, y: -4 }}
              className="flex items-center gap-2 glass rounded-full px-4 py-2 cursor-default"
              style={{ border: `1px solid ${item.color}22` }}
            >
              <span className="text-base">{item.emoji}</span>
              <span className="text-sm text-slate-300 font-medium">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
