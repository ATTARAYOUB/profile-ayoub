import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { profile } from "../../data/profile";
import { skillGroups } from "../../data/skills";
import { projects } from "../../data/projects";
import { experience } from "../../data/experience";
import { missions } from "../../data/missions";
import { obtainedCertifications, trainingCourses } from "../../data/certifications";

type Line = { id: number; kind: "input" | "output" | "system" | "error"; text: string };

let lineId = 0;
const nextId = () => { lineId += 1; return lineId; };

const BANNER = ["Ayoub Attar — interactive portfolio shell", "Type `help` to see available commands."];
const HELP = ["Available commands: help about skills projects experience missions certifications contact socials clear"];

function buildOutput(raw: string): { lines: string[]; error?: boolean; clear?: boolean } {
  const c = raw.trim().toLowerCase().split(/\s+/)[0];
  if (!c) return { lines: [] };
  switch (c) {
    case "help": return { lines: HELP };
    case "about":
      return { lines: [`${profile.name} — ${profile.title}`, "", profile.summary, "", `Location: ${profile.location}`, `Availability: ${profile.availability}`] };
    case "skills":
      return { lines: skillGroups.flatMap((g) => [`▸ ${g.title}`, `  ${g.items.join(", ")}`]) };
    case "projects":
      return { lines: [`Public projects (${projects.length}):`, ...projects.flatMap(p => [`▸ ${p.title} [${p.category}]`, `  ${p.tagline}`, `  stack: ${p.stack.join(", ")}`, `  repo:  ${p.repo}`])] };
    case "experience":
      return { lines: experience.flatMap(i => [`▸ ${i.role} — ${i.company}`, `  ${i.period} · ${i.location}`, `  ${i.description}`]) };
    case "missions":
      return { lines: missions.length ? missions.flatMap(m => [`▸ ${m.city}, ${m.country} — ${m.facility}`, `  ${m.employer} · ${m.period} · ${m.status}`, `  ${m.role}`, `  ${m.details}`]) : ["No verified mission details published yet."] };
    case "certifications":
      return { lines: [`Verified certifications (${obtainedCertifications.length}):`, ...obtainedCertifications.map(it => `▸ ${it.name} — ${it.issuer}${it.level ? ` (${it.level})` : ""}${it.issued ? ` · ${it.issued}` : ""}`), "", `Training courses: ${trainingCourses.length} (not counted as certifications).`] };
    case "contact":
      return { lines: [`Email:    ${profile.email}`, `Phone:    ${profile.phone}`, `Location: ${profile.location}`, `LinkedIn: ${profile.linkedin}`, `GitHub:   ${profile.github}`] };
    case "socials":
      return { lines: [`GitHub:   ${profile.github}`, `LinkedIn: ${profile.linkedin}`, `Email:    mailto:${profile.email}`] };
    case "clear":
      return { lines: [], clear: true };
    default:
      return { lines: [`Command not found: ${c}. Type \`help\` for list.`], error: true };
  }
}

export function TerminalConsole() {
  const reduce = useReducedMotion();
  const [lines, setLines] = useState<Line[]>(BANNER.map(t => ({ id: nextId(), kind: "system", text: t })));
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(t => window.clearTimeout(t)), []);
  const clearTimers = () => { timers.current.forEach(t => window.clearTimeout(t)); timers.current = []; };
  useEffect(() => { const n = scrollRef.current; if (n) n.scrollTop = n.scrollHeight; }, [lines]);

  const appendLines = useCallback((newLines: string[], kind: Line["kind"]) => {
    if (reduce) { setLines((cur) => [...cur, ...newLines.map(l => ({ id: nextId(), kind, text: l }))]); return; }
    setTyping(true);
    newLines.forEach((t, i) => {
      const timer = window.setTimeout(() => {
        setLines((cur) => [...cur, { id: nextId(), kind, text: t }]);
        if (i === newLines.length - 1) setTyping(false);
      }, 90 * (i + 1));
      timers.current.push(timer);
    });
  }, [reduce]);

  const run = useCallback((raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    setHistory((cur) => [...cur, trimmed]);
    setHistoryIndex(-1);
    setLines((cur) => [...cur, { id: nextId(), kind: "input", text: trimmed }]);
    const result = buildOutput(trimmed);
    if (result.clear) { clearTimers(); setTyping(false); setLines(BANNER.map(t => ({ id: nextId(), kind: "system", text: t }))); return; }
    appendLines(result.lines, result.error ? "error" : "output");
  }, [appendLines]);

  const onSubmit = (e: React.FormEvent) => { e.preventDefault(); if (typing) return; run(input); setInput(""); };
  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      const nxt = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nxt); setInput(history[nxt] ?? "");
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex < 0) return;
      const nxt = historyIndex + 1;
      if (nxt >= history.length) { setHistoryIndex(-1); setInput(""); } else { setHistoryIndex(nxt); setInput(history[nxt] ?? ""); }
    }
  };

  return (
    <div ref={scrollRef} className="relative h-[360px] overflow-y-auto rounded-xl bg-[#05070c] px-4 py-4 font-mono text-[12.5px] sm:text-[13px] leading-relaxed" onClick={() => inputRef.current?.focus()}>
      {lines.map(l => {
        if (l.kind === "input") return <div key={l.id}><span className="text-emaccent">visitor@ayoub</span> <span className="text-emaccent">$</span> <span className="text-ink">{l.text}</span></div>;
        if (l.kind === "system") return <div key={l.id} className="text-muted">{l.text}</div>;
        if (l.kind === "error") return <div key={l.id} className="text-red-400">{l.text}</div>;
        return <div key={l.id} className="text-ink/80">{l.text}</div>;
      })}
      <form onSubmit={onSubmit} className="mt-1 flex items-center gap-1.5">
        <span className="text-emaccent">visitor@ayoub</span> <span className="text-emaccent">$</span>
        <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKeyDown} disabled={typing} autoComplete="off" aria-label="Terminal command input" className="flex-1 bg-transparent outline-none text-ink placeholder:text-muted/50" placeholder={typing ? "..." : "type a command"} />
      </form>
    </div>
  );
}
