
import { Breadcrumb } from '../components/GameUI'

import React from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n'
import Container from '../components/Container'
import SectionHeader from '../components/SectionHeader'

export default function Projects() {
  const { lang } = useLang()
  const L = (en, ar) => (lang === 'ar' ? ar : en)

  return (
    <Container>
      <Breadcrumb items={[{ to: '/', label: L('Home', 'الرئيسية') }, { to: '#', label: L('Projects', 'المشاريع') }]} />
      <SectionHeader label={L('Featured Work', 'أبرز الأعمال')} title={L('Projects', 'المشاريع')} description={L('Verified projects only.', 'المشاريع الموثقة فقط.')} />
      <div className="grid md:grid-cols-2 gap-6">
        <Link to="/projects/hl7-inspector" className="block p-6 rounded-lg border border-border-subtle bg-surface hover:border-border-highlight transition-all">
          <h3 className="text-lg font-bold text-accent-primary mb-2">HL7 Inspector</h3>
          <p className="text-sm text-text-secondary">{L('Healthcare interoperability & HL7 processing tool.', 'أداة تكامل الرعاية الصحية ومعالجة HL7.')}</p>
          <span className="inline-block mt-3 text-xs font-mono px-2 py-1 rounded bg-elevated border border-border-subtle text-text-secondary">{L('Live Demo', 'نسخة مباشرة')} →</span>
        </Link>
      </div>
    </Container>
  )
}
