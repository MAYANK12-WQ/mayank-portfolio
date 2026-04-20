"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const jobs = [
  {
    title: "Software Engineer (AI/ML)",
    company: "Damco Solutions",
    period: "May 2024 — Present",
    color: "#00d4ff",
    icon: "🤖",
    points: [
      "Architecting sophisticated AI agents using LangChain & LlamaIndex for automated workflow optimization",
      "Fine-tuning LLMs (GPT, BERT, domain-specific transformers) for specialized enterprise tasks",
      "Implementing RAG systems with Pinecone & Weaviate vector databases for real-time contextual AI",
      "Designing end-to-end ML pipelines following MLOps best practices for production deployment",
      "Building multi-agent systems with complex reasoning for enterprise automation & customer service",
      "Conducting A/B testing & continuous optimization improving AI system accuracy by 35%+",
    ],
  },
  {
    title: "Sommelier & Barman",
    company: "Santosha Cenon, Bordeaux",
    period: "2022 — 2023",
    color: "#8b5cf6",
    icon: "🍷",
    points: [
      "Provided expert sommelier services — sharpened pattern recognition and taste precision",
      "Tailored beverage recommendations — mastered understanding client needs (now: user requirements)",
      "Quality control through sensory evaluation — discipline carried into AI model evaluation today",
    ],
  },
  {
    title: "Barman",
    company: "Caffe-OZ, Bordeaux",
    period: "2021 — 2022",
    color: "#f59e0b",
    icon: "☕",
    points: [
      "Expert coffee brewing & espresso techniques — precision under pressure",
      "Customer experience-first mindset — foundation for user-centric AI product thinking",
    ],
  },
  {
    title: "Assistant Wine-maker",
    company: "Chateau Laroche Pipeau",
    period: "2019 — 2020",
    color: "#ec4899",
    icon: "🍇",
    points: [
      "Assisted in end-to-end winemaking: grape receiving, fermentation monitoring, aging, bottling",
      "Analytical testing of wine samples (pH, acidity, sugar) — early data science in disguise",
      "Maintained detailed process records — documentation discipline now applied to ML experiments",
    ],
  },
];

export default function Experience() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-pad relative overflow-hidden" ref={ref}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 20% 50%, #00d4ff08, transparent 60%)" }}
      />

      <div className="max-w-5xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 text-sm tracking-widest uppercase font-semibold mb-3">Career Path</p>
          <h2 className="section-heading text-4xl md:text-5xl font-black text-white inline-block">
            Experience
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-cyan-500/30 to-transparent" />

          <div className="space-y-12">
            {jobs.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Desktop: half-width content */}
                <div className={`flex-1 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"} pl-14 md:pl-0`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass rounded-2xl p-6 cursor-default group"
                    style={{ border: `1px solid ${job.color}22`, boxShadow: `0 0 30px ${job.color}08` }}
                  >
                    <div
                      className={`flex items-center gap-3 mb-3 ${i % 2 !== 0 ? "" : "md:flex-row-reverse md:justify-end"}`}
                    >
                      <span className="text-2xl group-hover:scale-110 transition-transform">{job.icon}</span>
                      <div className={i % 2 !== 0 ? "" : "md:text-right"}>
                        <h3 className="text-white font-bold text-lg leading-tight">{job.title}</h3>
                        <p className="text-sm font-semibold" style={{ color: job.color }}>{job.company}</p>
                      </div>
                    </div>

                    <span
                      className={`inline-block text-xs font-mono text-slate-500 mb-4 glass px-2 py-1 rounded-full`}
                    >
                      {job.period}
                    </span>

                    <ul className={`space-y-2 ${i % 2 !== 0 ? "" : "md:text-right"}`}>
                      {job.points.map((pt) => (
                        <li key={pt} className="text-slate-400 text-sm leading-relaxed flex gap-2 items-start">
                          <span style={{ color: job.color }} className="mt-1 flex-shrink-0">▸</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Center dot */}
                <div
                  className="absolute left-4 md:left-1/2 top-6 md:-translate-x-1/2 w-5 h-5 rounded-full border-2 flex-shrink-0 z-10"
                  style={{
                    borderColor: job.color,
                    background: "#030308",
                    boxShadow: `0 0 15px ${job.color}66`,
                  }}
                />

                {/* Desktop spacer */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
