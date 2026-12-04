import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLang } from '../i18n'

export default function Layout({ children }) {
  const { lang, setLang, t } = useLang()
  const loc = useLocation()
  const nav = [
    { to: '/', label: t('nav_home') },
    { to: '/about', label: t('nav_about') },
    { to: '/skills', label: t('nav_skills') },
    { to: '/projects', label: t('nav_projects') },
    { to: '/experience', label: t('nav_experience') },
    { to: '/education', label: t('nav_education') },
    { to: '/achievements', label: t('nav_achievements') },
    { to: '/contact', label: t('nav_contact') },
  ]
  return (
    <div className="min-h-screen bg-[#080B1A] text-[#F5F7FF] font-sans">
      <nav className="sticky top-0 z-50 backdrop-blur bg-[#080B1A]/80 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-bold text-[#00D9FF]">AA</Link>
          <div className="hidden md:flex gap-4">
            {nav.map(n => (
              <Link key={n.to} to={n.to} className={`text-sm ${loc.pathname===n.to?'text-[#00D9FF]':'text-[#AAB5D1] hover:text-white'}`}>{n.label}</Link>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={()=>setLang(lang==='en'?'ar':'en')} className="px-2 py-1 text-xs border border-white/20 rounded">{lang.toUpperCase()}</button>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    </div>
  )
}