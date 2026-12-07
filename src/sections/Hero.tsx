import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "../data/profile";
import { healthcareYears } from "../data/stats";
import { HeroFx } from "../components/ui/HeroFx";

const roles = [
  "Healthcare Technology Specialist",
  "Pharmacy Automation Specialist",
  "Software Developer",
  "IT Solutions Specialist",
];

function useTypewriter(words: string[]) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) {
      setSub(words[0]);
      return;
    }
    const current = words[index];
    let timeout: number;
    if (!deleting && sub.length < current.length) {
      timeout = window.setTimeout(() => setSub(current.slice(0, sub.length + 1)), 70);
    } else if (!deleting && sub.length === current.length) {
      timeout = window.setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && sub.length > 0) {
      timeout = window.setTimeout(() => setSub(current.slice(0, sub.length - 1)), 35);
    } else {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }
    return () => window.clearTimeout(timeout);
  }, [sub, deleting, index, words, reduce]);

  return sub;
}

export function Hero() {
  const typed = useTypewriter(roles);
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-end overflow-hidden bg-base pt-28 pb-16 sm:pb-20"
    >
      {/* background */}
      <div className="absolute inset-0 bg-grid mask-fade-b opacity-70" aria-hidden="true" />
      <div className="absolute inset-0 noise" aria-hidden="true" />
      <div
        className="absolute -top-24 -left-24 h-[32rem] w-[32rem] rounded-full blur-3xl opacity-30"
        style={{
          background: "radial-gradient(circle at 30% 30%, #3B82F6, transparent 65%)",
          animation: "drift 24s ease-in-out infinite",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-25"
        style={{
          background: "radial-gradient(circle at 70% 40%, #22D3EE, transparent 65%)",
          animation: "drift 30s ease-in-out infinite reverse",
        }}
        aria-hidden="true"
      />
      <HeroFx />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-end">
          <div className="lg:col-span-7">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-4 mb-8"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.28em] uppercase text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.12)]" />
                {profile.availability}
              </span>
              <span className="hidden sm:inline-block h-px flex-1 max-w-[120px] bg-white/10" />
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[12px] text-muted">
                <MapPin size={13} className="text-accent2" />
                {profile.location}
              </span>
            </motion.div>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-sm sm:text-[15px] text-accent2/90 tracking-wide mb-5"
            >
              <span className="text-muted">&lt;</span>Hello, I&apos;m
              <span className="text-muted"> /&gt;</span>
            </motion.p>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold tracking-tight leading-[0.92] text-[clamp(2.8rem,9vw,6.6rem)]"
            >
              <span className="block text-ink">AYOUB</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-ink via-ink to-muted/60">
                ATTAR<span className="text-accent">.</span>
              </span>
            </motion.h1>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-mono text-sm sm:text-base text-accent2 tracking-wider uppercase"
            >
              Full-Stack Developer &nbsp;·&nbsp; Healthcare IT &amp; Medical Technology
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2"
            >
              <span className="font-mono text-[13px] sm:text-sm text-muted tracking-wide">
                <span className="text-accent2 mr-2">&gt;</span>
                {typed}
                <span className="inline-block w-[2px] h-[1.1em] bg-accent2 ml-1 align-middle animate-pulse" aria-hidden="true" />
              </span>
            </motion.div>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-xl text-base sm:text-lg text-muted leading-relaxed"
            >
              I work where healthcare technology meets software — maintaining
              hospital pharmacy automation, supporting clinical systems, and
              building reliable applications with clean craft and real-world impact.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-3 rounded-full bg-ink text-base px-7 py-3.5 text-[14px] font-semibold hover:bg-white transition-colors"
              >
                View Projects
                <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.02] px-7 py-3.5 text-[14px] font-medium text-ink hover:border-accent/50 hover:bg-accent/10 transition-all"
              >
                Contact Me
              </a>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 flex items-center gap-5"
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
              >
                <Github size={18} />
                <span className="hidden sm:inline">GitHub</span>
              </a>
              <span className="h-4 w-px bg-white/10" aria-hidden="true" />
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
              >
                <Linkedin size={18} />
                <span className="hidden sm:inline">LinkedIn</span>
              </a>
              <span className="h-4 w-px bg-white/10 hidden sm:block" aria-hidden="true" />
              <span className="hidden sm:inline-flex items-center gap-2 text-sm text-muted">
                <span className="font-mono text-accent2/80 text-xs">ID</span>
                {profile.brand}
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-[440px] lg:max-w-none">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/20 via-transparent to-accent2/20 blur-2xl opacity-70" aria-hidden="true" />
              <div className="relative aspect-[4/5] rounded-[2rem] border border-white/10 bg-card/40 overflow-hidden shadow-glow">
                <div className="absolute inset-0 bg-gradient-to-t from-base via-base/10 to-transparent z-10" aria-hidden="true" />
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent2/10 mix-blend-screen z-10" aria-hidden="true" />
                <img
                  src={profile.avatar}
                  alt="Ayoub Attar — professional profile photo"
                  className="h-full w-full object-cover object-center grayscale-[15%] contrast-[1.02]"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="absolute top-5 left-5 z-20 font-mono text-[10px] tracking-[0.22em] text-ink/70 bg-base/40 backdrop-blur px-3 py-2 border border-white/10 rounded">
                  CASABLANCA.MA
                </div>
                <div className="absolute bottom-5 left-5 right-5 z-20 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.25em] text-accent2 uppercase mb-1">Based in</p>
                    <p className="font-display text-lg text-ink">Morocco</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-3xl font-bold text-ink/90">{healthcareYears}<span className="text-accent2">+</span></p>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">Years in health tech</p>
                  </div>
                </div>
              </div>
              {/* decorative frame */}
              <div className="absolute -bottom-4 -right-4 w-28 h-28 border-b border-r border-accent2/30 rounded-br-3xl pointer-events-none hidden sm:block" aria-hidden="true" />
              <div className="absolute -top-4 -left-4 w-28 h-28 border-t border-l border-accent/30 rounded-tl-3xl pointer-events-none hidden sm:block" aria-hidden="true" />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 sm:mt-20 flex items-center justify-between gap-6 border-t border-white/5 pt-6"
        >
          <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
            Healthcare technology / Software engineering / Real-world systems
          </p>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="hidden sm:inline-flex items-center gap-3 text-[11px] font-mono tracking-[0.2em] text-muted hover:text-ink transition-colors uppercase"
          >
            Scroll
            <span className="relative h-10 w-px bg-white/10 overflow-hidden">
              <span className="absolute top-0 left-0 w-full h-3 bg-accent2 animate-[scrollDrop_1.6s_ease-in-out_infinite]" />
            </span>
          </a>
        </motion.div>
      </div>

      <style>{`
        @keyframes scrollDrop {
          0% { transform: translateY(-100%); opacity: 0; }
          30% { opacity: 1; }
          100% { transform: translateY(250%); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
