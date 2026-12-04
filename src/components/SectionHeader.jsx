import React from 'react'

export default function SectionHeader({ label, title, description }) {
  return (
    <div className="text-center max-w-[700px] mx-auto mb-12">
      {label && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-accent-primary mb-3">
          <span className="w-2.5 h-2.5 rounded-full bg-accent-primary shadow-[0_0_12px_var(--glow-primary)]" />
          {label}
        </span>
      )}
      <h2 className="text-[clamp(1.6rem,3vw,2.35rem)] leading-tight mb-4 text-text-primary">
        {title}
      </h2>
      {description && (
        <p className="text-text-secondary text-[1.05rem] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}