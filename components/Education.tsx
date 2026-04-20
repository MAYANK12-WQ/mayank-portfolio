"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const education = [
  {
    degree: "Masters in Wine & Spirits Marketing Management",
    school: "Rome Business School",
    year: "2023 — 2024",
    location: "Rome, Italy",
    color: "#ec4899",
    icon: "🏛️",
    note: "Blended luxury marketing mastery with AI entrepreneurship vision",
  },
  {
    degree: "Masters in Wine & Spirits Marketing Management",
    school: "I.N.S.E.E.C Business School",
    year: "2018 — 2019",
    location: "Bordeaux, France",
    color: "#8b5cf6",
    icon: "🍷",
    note: "Deep immersion in sensory analysis & quality management — now applied to AI evaluation",
  },
  {
    degree: "Bachelor of Information Technology",
    school: "S.R.M University",
    year: "2012 — 2016",
    location: "India",
    color: "#00d4ff",
    icon: "🎓",
    note: "Computer science foundation: algorithms, data structures, software engineering",
  },
];

const certs = [
  { name: "CS50 Python Certification",                    org: "Harvard",         color: "#00d4ff", emoji: "🐍" },
  { name: "CS229 Artificial Intelligence",               org: "Stanford",        color: "#8b5cf6", emoji: "🤖" },
  { name: "Machine Learning Specialization",             org: "Andrew Ng / Coursera", color: "#f59e0b", emoji: "📈" },
  { name: "Deep Learning Specialization",                org: "deeplearning.ai", color: "#ec4899", emoji: "🧠" },
  { name: "AWS Certified Machine Learning — Specialty",  org: "Amazon AWS",      color: "#f97316", emoji: "☁️" },
  { name: "Azure AI Engineer Associate",                 org: "Microsoft",       color: "#00d4ff", emoji: "💎" },
  { name: "100x Engineers Program",                      org: "100x Engineers",  color: "#10b981", emoji: "⚡" },
];

export default function Education() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="section-pad relative overflow-hidden" ref={ref}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 80%, #ec489908, transparent 60%)" }}
      />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-pink-400 text-sm tracking-widest uppercase font-semibold mb-3">Academic Journey</p>
          <h2 className="section-heading text-4xl md:text-5xl font-black text-white inline-block">
            Education & Certifications
          </h2>
        </motion.div>

        {/* Education cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {education.map((e, i) => (
            <motion.div
              key={e.school}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass rounded-2xl p-6 cursor-default relative overflow-hidden"
              style={{ border: `1px solid ${e.color}22` }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, ${e.color}, transparent)` }}
              />

              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{e.icon}</span>
                <span
                  className="text-xs font-mono px-2 py-1 rounded-full glass"
                  style={{ color: e.color, border: `1px solid ${e.color}33` }}
                >
                  {e.year}
                </span>
              </div>

              <h3 className="text-white font-bold mb-2 leading-snug text-sm">{e.degree}</h3>
              <p className="font-semibold text-sm mb-1" style={{ color: e.color }}>{e.school}</p>
              <p className="text-slate-500 text-xs mb-4">📍 {e.location}</p>
              <p className="text-slate-400 text-xs leading-relaxed italic">{e.note}</p>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <h3 className="text-center text-slate-400 text-xs tracking-widest uppercase mb-8">
            Professional Certifications
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {certs.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.06 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="glass rounded-xl p-4 cursor-default group flex flex-col gap-2"
                style={{
                  border: `1px solid ${c.color}22`,
                  boxShadow: `0 0 20px ${c.color}08`,
                }}
              >
                <span className="text-2xl group-hover:scale-110 transition-transform">{c.emoji}</span>
                <p className="text-white text-xs font-semibold leading-tight">{c.name}</p>
                <p className="text-xs" style={{ color: c.color }}>{c.org}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
