import React from 'react'
import useTilt from '../hooks/useTilt'

export default function ProjectCard({ title, tech = [], challenge, solution, impact, onDemo, onCase }) {
  const ref = useTilt(6)
  return (
    <article ref={ref} className="card-3d group relative rounded-lg border border-border-subtle bg-surface overflow-hidden transition-all duration-300 hover:border-border-highlight">
      <div className="card-sheen pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.09), transparent 45%)' }} />
      <div className="relative z-10 p-6 flex flex-col gap-3 h-full">
        <div className="flex flex-wrap gap-2">
          {tech.map((t, i) => (
            <span key={i} className="font-mono text-xs font-bold px-2 py-1 rounded bg-elevated border border-border-subtle text-text-secondary">
              {t}
            </span>
          ))}
        </div>
        <h3 className="text-lg font-bold text-text-primary m-0">{title}</h3>
        {challenge && <p className="text-sm text-text-secondary m-0"><span className="text-accent-primary font-bold uppercase text-xs tracking-wide mr-1">Challenge:</span>{challenge}</p>}
        {solution && <p className="text-sm text-text-secondary m-0"><span className="text-accent-primary font-bold uppercase text-xs tracking-wide mr-1">Solution:</span>{solution}</p>}
        {impact && <p className="text-sm text-accent-warm font-semibold m-0"><span className="text-accent-primary font-bold uppercase text-xs tracking-wide mr-1">Impact:</span>{impact}</p>}
        <div className="flex gap-3 mt-auto pt-2">
          {onDemo && <button onClick={onDemo} className="text-sm font-medium text-accent-primary hover:underline">Live Demo</button>}
          {onCase && <button onClick={onCase} className="text-sm font-medium text-text-secondary hover:text-text-primary hover:underline">Case Study / Repo</button>}
        </div>
      </div>
    </article>
  )
}