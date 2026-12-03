import { motion } from "framer-motion";
import { ExternalLink, Layers, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { portfolioData } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
            03 // Featured Work
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Academic &amp; Full-Stack Projects
          </h2>
          <p className="mt-3 max-w-2xl text-slate-400">
            End-to-end systems spanning hardware sensor telemetry, resilient Node.js APIs, and modern React &amp; Flutter interfaces.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {portfolioData.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.12 }}
              whileHover={{ y: -6 }}
              className="glass-card group relative flex flex-col justify-between overflow-hidden rounded-3xl p-8 transition-all duration-300"
            >
              {/* Top subtle gradient line */}
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div>
                {/* Header badges */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
                    <Layers className="h-3.5 w-3.5" />
                    {project.badge}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {project.year}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display mt-5 text-2xl font-bold text-slate-100 transition-colors group-hover:text-cyan-300">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                {/* Metrics Strip */}
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-slate-800/90 bg-slate-900/60 px-3 py-2.5 text-center"
                    >
                      <div className="font-display text-sm font-bold text-emerald-300">
                        {m.value}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Key Highlights */}
                <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                  {project.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span className="leading-relaxed text-slate-300/90">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer: Tech stack + Links */}
              <div className="mt-8 border-t border-slate-800/80 pt-6">
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {project.links.live && project.links.live !== "#" && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400/15 px-4 py-2 text-xs font-semibold text-cyan-300 transition-colors hover:bg-cyan-400/25"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Site
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.links.github && project.links.github !== "#" && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      GitHub Repo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
