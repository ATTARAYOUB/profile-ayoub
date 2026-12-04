
import React from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n'
import Container from '../components/Container'

export default function NotFound() {
  const { lang } = useLang()
  const L = (en, ar) => (lang === 'ar' ? ar : en)
  return (
    <Container>
      <div className="text-center py-20">
        <h1 className="text-5xl font-bold text-accent-primary mb-4">404</h1>
        <p className="text-text-secondary mb-6">{L('Page Not Found', 'الصفحة غير موجودة')}</p>
        <div className="flex justify-center gap-4">
          <Link to="/" className="px-6 py-3 rounded-md bg-grad-brand text-canvas font-semibold">{L('Home', 'الرئيسية')}</Link>
          <Link to="/projects" className="px-6 py-3 rounded-md border border-border-subtle text-text-primary font-semibold hover:border-border-highlight">{L('Projects', 'المشاريع')}</Link>
        </div>
      </div>
    </Container>
  )
}
