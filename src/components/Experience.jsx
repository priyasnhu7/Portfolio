import { motion } from "framer-motion";
import { Briefcase, Users } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
            04 // Journey
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Experience &amp; Leadership
          </h2>
        </motion.div>

        <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-[2px] before:bg-gradient-to-b before:from-cyan-400 before:via-emerald-400/60 before:to-transparent md:before:left-1/2 md:before:-translate-x-1/2">
          {portfolioData.experience.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className={`relative flex flex-col md:flex-row ${
                  isEven ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute top-6 left-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/50 bg-[#06090f] text-cyan-400 shadow-[0_0_20px_rgba(56,189,248,0.3)] md:left-1/2 md:-translate-x-1/2">
                  {exp.type === "Internship" ? (
                    <Briefcase className="h-4 w-4" />
                  ) : (
                    <Users className="h-4 w-4 text-emerald-400" />
                  )}
                </div>

                {/* Card */}
                <div
                  className={`ml-14 md:ml-0 md:w-[46%] ${
                    isEven ? "md:mr-auto" : "md:ml-auto"
                  }`}
                >
                  <div className="glass-card rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                        {exp.type}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-xl font-bold text-slate-100">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-cyan-300">
                      {exp.company}
                    </p>

                    <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                      {exp.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                          <span className="leading-relaxed text-slate-300/90">
                            {b}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
