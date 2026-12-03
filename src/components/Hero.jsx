import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Mail,
  Activity,
  Cpu,
  Database,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { portfolioData } from "../data/portfolioData";

const roles = [
  "CS (Data Science) Undergraduate",
  "AI/ML & Data Science Aspirant",
  "Full-Stack & Flutter Developer",
  "IoT Systems Builder & Researcher",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [aqiValue, setAqiValue] = useState(42);
  const [packetCount, setPacketCount] = useState(128);

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);

    // Subtle live telemetry simulation nodding to his IoT Air Quality project
    const telemetryTimer = setInterval(() => {
      setAqiValue(Math.floor(38 + Math.random() * 14));
      setPacketCount((prev) => prev + 1);
    }, 2500);

    return () => {
      clearInterval(roleTimer);
      clearInterval(telemetryTimer);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center pt-28 pb-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
        {/* Left Column: Intro */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {portfolioData.personal.statusBadge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="font-display text-4xl leading-[1.1] font-bold tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m{" "}
            <span className="text-gradient-cyan">
              {portfolioData.personal.name}
            </span>
          </motion.h1>

          {/* Animated Role Switcher */}
          <div className="mt-4 h-9 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={roleIndex}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.35 }}
                className="font-mono text-base font-medium text-cyan-300 sm:text-xl"
              >
                &gt; {roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {portfolioData.personal.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(56,189,248,0.3)] transition-all hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(56,189,248,0.5)]"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-slate-800/80"
            >
              <Mail className="h-4 w-4 text-cyan-400" />
              Get In Touch
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <span className="mr-1 font-mono text-xs tracking-wider text-slate-500 uppercase">
              Connect:
            </span>
            <a
              href={portfolioData.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:-translate-y-0.5 hover:border-cyan-500/40 hover:text-cyan-300"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={portfolioData.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:-translate-y-0.5 hover:border-cyan-500/40 hover:text-cyan-300"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={portfolioData.links.codolio}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-300"
            >
              <Code2 className="h-4 w-4" />
              Codolio
            </a>
          </motion.div>
        </div>

        {/* Right Column: Interactive Telemetry & Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="glass-card relative overflow-hidden rounded-3xl p-6 shadow-2xl">
            {/* Top window bar */}
            <div className="mb-5 flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="font-mono text-xs text-slate-400">
                priyanshu.telemetry.sim
              </span>
            </div>

            {/* Code snippet */}
            <div className="rounded-2xl border border-slate-800/90 bg-[#05080f] p-4 font-mono text-xs leading-relaxed sm:text-sm">
              <div className="text-slate-500">{"// Developer Profile"}</div>
              <div>
                <span className="text-violet-400">const</span>{" "}
                <span className="text-cyan-300">engineer</span>{" "}
                <span className="text-slate-400">=</span> {"{"}
              </div>
              <div className="pl-4">
                <span className="text-slate-400">degree:</span>{" "}
                <span className="text-emerald-300">
                  &quot;B.Tech CSE (Data Science)&quot;
                </span>
                ,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">college:</span>{" "}
                <span className="text-emerald-300">&quot;AKGEC, 2027&quot;</span>
                ,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">stack:</span> [
                <span className="text-amber-300">&quot;Python&quot;</span>,{" "}
                <span className="text-amber-300">&quot;React&quot;</span>,{" "}
                <span className="text-amber-300">&quot;Flutter&quot;</span>,{" "}
                <span className="text-amber-300">&quot;Node.js&quot;</span>],
              </div>
              <div className="pl-4">
                <span className="text-slate-400">research:</span>{" "}
                <span className="text-cyan-300">&quot;IoT Air Quality&quot;</span>
              </div>
              <div>{"};"}</div>
            </div>

            {/* Live Simulated IoT Widget */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-3.5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>ESP8266 + MQ-135</span>
                  <Activity className="h-3.5 w-3.5 text-cyan-400" />
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-2xl font-bold text-slate-100">
                    {aqiValue}
                  </span>
                  <span className="font-mono text-xs text-emerald-400">
                    AQI · Good
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-3.5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Render Sync</span>
                  <Database className="h-3.5 w-3.5 text-emerald-400" />
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-2xl font-bold text-slate-100">
                    #{packetCount}
                  </span>
                  <span className="font-mono text-xs text-cyan-400">
                    5s poll
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Pills */}
            <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-900/40 px-4 py-2.5 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-cyan-400" />
                Data Pipelines
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                UI Engineering
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
