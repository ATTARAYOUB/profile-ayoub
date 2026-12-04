
import { Breadcrumb } from '../components/GameUI'

import React from 'react'
import { useLang } from '../i18n'
import Container from '../components/Container'
import SectionHeader from '../components/SectionHeader'

export default function Contact() {
  const { lang } = useLang()
  const L = (en, ar) => (lang === 'ar' ? ar : en)
  return (
    <Container>
      <Breadcrumb items={[{ to: '/', label: L('Home', 'الرئيسية') }, { to: '#', label: L('Contact', 'تواصل') }]} />
      <SectionHeader label={L('Contact', 'تواصل')} title={L("Let's Build Something Impactful", 'لنُنشئ شيئًا مؤثراً معًا')} />
      <div className="max-w-[65ch] mx-auto space-y-3 text-center">
        <p className="text-text-secondary">ATTAR.AYOUB@outlook.com</p>
        <p className="text-text-secondary">github.com/ATTARAYOUB · linkedin.com/in/itsayoubattar</p>
        <div className="flex flex-wrap gap-3 justify-center mt-6">
          <a href="mailto:ATTAR.AYOUB@outlook.com" className="px-5 py-3 rounded-md bg-grad-brand text-canvas font-semibold text-sm">Email Me</a>
          <a href="https://linkedin.com/in/itsayoubattar" target="_blank" rel="noopener" className="px-5 py-3 rounded-md border border-border-subtle text-text-primary font-semibold text-sm hover:border-border-highlight">LinkedIn</a>
        </div>
      </div>
    </Container>
  )
}
