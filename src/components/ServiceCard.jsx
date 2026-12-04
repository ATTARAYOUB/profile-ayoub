import React from 'react'
import useTilt from '../hooks/useTilt'

export default function ServiceCard({ tag, title, price, duration, description, scope = [], cta = 'Book a Call', onCta }) {
  const ref = useTilt(6)
  return (
    <article ref={ref} className="card-3d group relative rounded-lg border border-border-subtle bg-surface overflow-hidden transition-all duration-300 hover:border-border-highlight flex flex-col">
      <div className="card-sheen pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.09), transparent 45%)' }} />
      <div className="relative z-10 p-6 flex flex-col gap-3 h-full">
        {tag && <span className="font-mono text-xs font-bold px-2 py-1 rounded bg-elevated border border-border-subtle text-accent-primary uppercase tracking-wider self-start">{tag}</span>}
        <h3 className="text-xl font-bold text-text-primary m-0">{title}</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-xs text-text-muted uppercase tracking-wider">From</span>
          <span className="font-mono text-2xl font-extrabold text-text-primary">{price}</span>
        </div>
        <div className="text-sm text-text-secondary">{duration}</div>
        {description && <p className="text-sm text-text-secondary m-0">{description}</p>}
        <ul className="list-none m-0 p-0 flex flex-col gap-1.5">
          {scope.map((s, i) => (
            <li key={i} className="text-sm text-text-secondary flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-primary shadow-[0_0_10px_var(--glow-primary)] flex-shrink-0" />
              {s}
            </li>
          ))}
        </ul>
        <button onClick={onCta} className="mt-auto w-full py-3 rounded-md bg-grad-brand text-canvas font-semibold text-sm hover:shadow-[0_0_20px_var(--glow-primary)] transition-all">
          {cta}
        </button>
      </div>
    </article>
  )
}