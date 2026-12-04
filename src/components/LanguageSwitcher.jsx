import React from 'react'
import { useLang } from '../i18n'

export default function LanguageSwitcher() {
  const { lang, setLang } = useLang()
  return (
    <div className="inline-flex rounded-full border border-border-subtle overflow-hidden bg-elevated">
      <button
        onClick={() => setLang('en')}
        className={`px-3 py-1 text-xs font-bold tracking-wider uppercase transition-all ${lang === 'en' ? 'bg-accent-primary text-canvas shadow-[0_0_14px_var(--glow-primary)]' : 'text-text-muted'}`}
      >
        EN
      </button>
      <button
        onClick={() => setLang('ar')}
        className={`px-3 py-1 text-xs font-bold tracking-wider uppercase transition-all ${lang === 'ar' ? 'bg-accent-primary text-canvas shadow-[0_0_14px_var(--glow-primary)]' : 'text-text-muted'}`}
      >
        AR
      </button>
    </div>
  )
}