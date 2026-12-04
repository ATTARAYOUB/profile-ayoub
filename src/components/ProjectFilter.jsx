import React from 'react'

export default function ProjectFilter({ filters, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 justify-center mb-8" role="tablist" aria-label="Filter projects">
      {filters.map((f) => (
        <button
          key={f.value}
          role="tab"
          aria-selected={active === f.value}
          onClick={() => onChange(f.value)}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 border ${
            active === f.value
              ? 'bg-accent-primary text-canvas border-accent-primary shadow-[0_0_18px_var(--glow-primary)]'
              : 'bg-surface text-text-secondary border-border-subtle hover:border-border-highlight hover:text-accent-primary'
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}