
import { Breadcrumb } from '../components/GameUI'

import React from 'react'
import { useLang } from '../i18n'
import Container from '../components/Container'
import SectionHeader from '../components/SectionHeader'

export default function Skills() {
  const { lang } = useLang()
  const L = (en, ar) => (lang === 'ar' ? ar : en)
  const skills = ['Java', 'Python', 'JavaScript', 'TypeScript', 'PHP', 'React', 'Django', 'Spring', 'PostgreSQL', 'MySQL', 'Docker', 'Git', 'Linux', 'Cloudflare', 'HL7', 'Pyxis', 'BD Rowa']
  return (
    <Container>
      <Breadcrumb items={[{ to: '/', label: L('Home', 'الرئيسية') }, { to: '#', label: L('Skills', 'المهارات') }]} />
      <SectionHeader label={L('Technical Skills', 'المهارات التقنية')} title={L('My Skills & Technology Inventory', 'مهاراتي وتقنياتي')} />
      <div className="flex flex-wrap gap-3 justify-center">
        {skills.map((s, i) => (
          <span key={i} className="font-mono text-sm font-bold px-4 py-2 rounded-lg bg-elevated border border-border-subtle text-text-secondary">{s}</span>
        ))}
      </div>
    </Container>
  )
}
