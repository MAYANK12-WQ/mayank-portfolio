"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const socials = [
  {
    name: "Email",
    value: "mayanksiingh2@gmail.com",
    href: "mailto:mayanksiingh2@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: "#00d4ff",
  },
  {
    name: "Phone",
    value: "+91 6201096937",
    href: "tel:+916201096937",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    color: "#8b5cf6",
  },
  {
    name: "LinkedIn",
    value: "mayanksingh-a1b751179",
    href: "https://linkedin.com/in/mayanksingh-a1b751179",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: "#f59e0b",
  },
  {
    name: "GitHub",
    value: "MAYANK12-WQ",
    href: "https://github.com/MAYANK12-WQ",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
      </svg>
    ),
    color: "#ec4899",
  },
];

export default function Contact() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent]  = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, subject, message } = form;
    const mailto = `mailto:mayanksiingh2@gmail.com?subject=${encodeURIComponent(subject || `Portfolio contact from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailto;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="section-pad relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 100%, #00d4ff08, transparent 60%)" }}
      />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 text-sm tracking-widest uppercase font-semibold mb-3">Let&apos;s Connect</p>
          <h2 className="section-heading text-4xl md:text-5xl font-black text-white inline-block">
            Get In Touch
          </h2>
          <p className="text-slate-400 mt-6 max-w-xl mx-auto">
            Open to exciting AI/ML opportunities, collaborations, or just a conversation about the future of AI.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div
              className="glass rounded-2xl p-8 mb-6 neon-border"
              style={{ position: "relative" }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-px rounded-t-2xl"
                style={{ background: "linear-gradient(90deg, transparent, #00d4ff, transparent)" }}
              />
              <h3 className="text-white font-bold text-xl mb-2">Mayank Shekhar</h3>
              <p className="text-cyan-400 text-sm mb-6">AI/ML Engineer · Ranchi, India</p>
              <div className="space-y-4">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div
                      className="w-10 h-10 rounded-xl glass flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all"
                      style={{ color: s.color, border: `1px solid ${s.color}33` }}
                    >
                      {s.icon}
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">{s.name}</p>
                      <p className="text-slate-300 text-sm group-hover:text-white transition-colors">{s.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <div className="glass neon-border rounded-xl p-4 flex items-center gap-4">
              <div className="relative">
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="absolute inset-0 w-3 h-3 rounded-full bg-green-400 animate-ping opacity-75" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">Available for opportunities</p>
                <p className="text-slate-400 text-xs">Open to full-time, contract & research roles</p>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 neon-border space-y-5">
              <div
                className="absolute top-0 left-0 right-0 h-px rounded-t-2xl"
                style={{ background: "linear-gradient(90deg, transparent, #8b5cf6, transparent)" }}
              />

              <div className="grid sm:grid-cols-2 gap-4">
                {(["name", "email"] as const).map((field) => (
                  <div key={field}>
                    <label className="text-xs text-slate-500 uppercase tracking-wider mb-1.5 block">
                      {field === "name" ? "Your Name" : "Email Address"}
                    </label>
                    <input
                      type={field === "email" ? "email" : "text"}
                      required
                      value={form[field]}
                      onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                      className="w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all focus:border-cyan-400/50"
                      style={{ border: "1px solid rgba(255,255,255,0.06)" }}
                      placeholder={field === "name" ? "John Doe" : "john@example.com"}
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="text-xs text-slate-500 uppercase tracking-wider mb-1.5 block">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all"
                  style={{ border: "1px solid rgba(255,255,255,0.06)" }}
                  placeholder="AI Collaboration / Job Opportunity"
                />
              </div>

              <div>
                <label className="text-xs text-slate-500 uppercase tracking-wider mb-1.5 block">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all resize-none"
                  style={{ border: "1px solid rgba(255,255,255,0.06)" }}
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(0,212,255,0.4)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-xl font-semibold text-black tracking-widest uppercase text-sm"
                style={{ background: sent ? "linear-gradient(135deg, #10b981, #059669)" : "linear-gradient(135deg, #00d4ff, #8b5cf6)" }}
              >
                {sent ? "✓ Message Sent!" : "Send Message →"}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
