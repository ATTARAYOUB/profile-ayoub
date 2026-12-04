import React from 'react'

const variants = {
  primary: 'bg-grad-brand text-canvas shadow-[0_0_20px_var(--glow-primary)] hover:shadow-[0_0_28px_var(--glow-primary),0_0_40px_var(--glow-violet)]',
  outline: 'bg-transparent border border-border-subtle text-text-primary hover:border-border-highlight hover:text-accent-primary hover:shadow-[0_0_18px_var(--glow-primary)]',
  accent: 'bg-accent-warm text-canvas',
}

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-semibold text-sm rounded-md px-5 py-3 transition-all duration-200 cursor-pointer ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}