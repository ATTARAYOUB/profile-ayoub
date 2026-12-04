
import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLang } from '../i18n'
import LanguageSwitcher from './LanguageSwitcher'

export default function Layout({ children }) {
  const { lang, t } = useLang()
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
    <div className="min-h-screen bg-canvas text-text-primary font-sans">
      <nav className="sticky top-0 z-50 backdrop-blur bg-canvas/80 border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-bold text-accent-primary">AA</Link>
          <div className="hidden md:flex gap-4">
            {nav.map(n => (
              <Link key={n.to} to={n.to} className={`text-sm ${loc.pathname===n.to?'text-accent-primary':'text-text-secondary hover:text-text-primary'}`}>{n.label}</Link>
            ))}
          </div>
          <div className="flex gap-2">
            <LanguageSwitcher />
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    </div>
  )
}
