import { motion } from "framer-motion";
import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
            01 // Overview
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            About Me &amp; Education
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Summary + Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-card rounded-3xl p-8 lg:col-span-7"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              Professional Summary
            </div>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {portfolioData.personal.summary}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {portfolioData.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4"
                >
                  <div className="font-display text-xl font-bold text-cyan-300">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-200">
                    {stat.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {stat.detail}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education Cards */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {portfolioData.education.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="glass-card group rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-slate-700 bg-slate-800/70 px-3 py-1 font-mono text-[11px] text-slate-300">
                    {edu.period}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-lg font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors">
                  {edu.degree}
                </h3>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-400">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                  {edu.institution}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
