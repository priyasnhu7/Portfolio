import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Copy,
  Check,
  Code2,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { portfolioData } from "../data/portfolioData";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${portfolioData.personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative pt-24 pb-16">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
            06 // Let&apos;s Connect
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Get In Touch
          </h2>
          <p className="mt-3 max-w-2xl text-slate-400">
            Open to AI/ML, Data Science, and Full-Stack Internship opportunities. Drop a message or reach out directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card flex flex-col justify-between rounded-3xl p-8 lg:col-span-5"
          >
            <div className="space-y-6">
              <div>
                <div className="font-mono text-xs text-slate-500 uppercase">
                  Email
                </div>
                <div className="mt-2 flex items-center justify-between gap-2 rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3">
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="flex items-center gap-2.5 truncate text-sm font-medium text-slate-200 hover:text-cyan-300"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                    <span className="truncate">
                      {portfolioData.personal.email}
                    </span>
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="flex shrink-0 items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                    title="Copy email"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <div className="font-mono text-xs text-slate-500 uppercase">
                  Phone
                </div>
                <a
                  href={`tel:${portfolioData.personal.phone.replace(/[^+\d]/g, "")}`}
                  className="mt-2 flex items-center gap-2.5 rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
                >
                  <Phone className="h-4 w-4 text-emerald-400" />
                  {portfolioData.personal.phone}
                </a>
              </div>

              <div>
                <div className="font-mono text-xs text-slate-500 uppercase">
                  Profiles
                </div>
                <div className="mt-2 grid grid-cols-3 gap-3">
                  <a
                    href={portfolioData.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-slate-800 bg-slate-900/60 py-3.5 text-xs font-medium text-slate-300 transition-all hover:-translate-y-0.5 hover:border-cyan-500/40 hover:text-cyan-300"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={portfolioData.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-slate-800 bg-slate-900/60 py-3.5 text-xs font-medium text-slate-300 transition-all hover:-translate-y-0.5 hover:border-cyan-500/40 hover:text-cyan-300"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href={portfolioData.links.codolio}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-slate-800 bg-slate-900/60 py-3.5 text-xs font-medium text-slate-300 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-300"
                  >
                    <Code2 className="h-4 w-4" />
                    Codolio
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Direct Message Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card rounded-3xl p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-mono text-xs text-slate-400">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="mb-2 block font-mono text-xs text-slate-400">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block font-mono text-xs text-slate-400">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                placeholder="Hi Priyanshu, let's connect regarding an internship or project..."
                className="w-full resize-none rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-cyan-400"
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(56,189,248,0.25)] transition-all hover:scale-[1.01] hover:shadow-[0_0_35px_rgba(56,189,248,0.45)] sm:w-auto"
            >
              <Send className="h-4 w-4" />
              Send Message
            </button>
          </motion.form>
        </div>

        {/* Footer */}
        <footer className="mt-20 border-t border-slate-800/80 pt-8 text-center text-xs text-slate-500">
          <p>
            Designed &amp; Built for{" "}
            <span className="text-slate-300">{portfolioData.personal.name}</span>{" "}
            · {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </section>
  );
}
