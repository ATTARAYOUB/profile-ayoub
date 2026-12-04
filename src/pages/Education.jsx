
import { Breadcrumb } from '../components/GameUI'

import React from 'react'
import { useLang } from '../i18n'
import Container from '../components/Container'
import SectionHeader from '../components/SectionHeader'

export default function Education() {
  const { lang } = useLang()
  const L = (en, ar) => (lang === 'ar' ? ar : en)
  return (
    <Container>
      <Breadcrumb items={[{ to: '/', label: L('Home', 'الرئيسية') }, { to: '#', label: L('Education', 'التعليم') }]} />
      <SectionHeader label={L('Education', 'التعليم')} title={L('Education & Learning', 'التعليم والتعلم')} />
      <div className="max-w-[65ch] mx-auto space-y-3">
        <p className="text-text-secondary leading-relaxed">
          {L('Licence in Software Engineering and Information Systems — ENSA Kénitra (2026).', 'إجازة في هندسة البرمجيات ونظم المعلومات — ENSA Kénitra (2026).')}
        </p>
        <p className="text-text-secondary leading-relaxed">
          {L('Arabic: Native · French: TCF TP — B1 · English: Intermediate', 'العربية: أصلي · الفرنسية: TCF TP — B1 · الإنجليزية: متوسط')}
        </p>
      </div>
    </Container>
  )
}
