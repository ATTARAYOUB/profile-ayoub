
import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useLang } from '../i18n'
import Container from '../components/Container'
import SectionHeader from '../components/SectionHeader'
import { GamePageHeader, Breadcrumb } from '../components/GameUI'
import NotFound from './NotFound'

const cases = {
  'hl7-inspector': {
    title: 'HL7 Inspector',
    subtitle: 'Healthcare Interoperability & HL7 Processing Tool',
    demo: 'https://hl7-inspector-nu.vercel.app',
    sections: [
      ['Project Overview', 'HL7 Inspector is a professional healthcare interoperability toolkit designed for engineers to parse, validate, and convert HL7 v2 messages.'],
      ['Demonstrated Features', 'Input (paste/upload/sample), inspect (segment-by-segment breakdowns), validate (structure against HL7 v2 rules), convert (JSON, XML, FHIR R4, ACK generation).'],
      ['User Workflow', '1 Input -> 2 Inspect -> 3 Validate -> 4 Convert.'],
    ],
  },
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const { lang } = useLang()
  const L = (en, ar) => (lang === 'ar' ? ar : en)
  if (!cases[slug]) return <NotFound />
  const c = cases[slug]
  return (
    <Container>
      <Breadcrumb items={[{ to: '/', label: L('Home', 'الرئيسية') }, { to: '/projects', label: L('Projects', 'المشاريع') }, { to: '#', label: c.title }]} />
      <GamePageHeader title={c.title} subtitle={c.subtitle} />
      {c.demo && <p className="mb-4"><a href={c.demo} target="_blank" rel="noopener" className="text-accent-primary hover:underline">{L('Live Demo', 'نسخة مباشرة')}</a></p>}
      {c.sections.map(([h, p]) => (
        <div key={h} className="mb-6 rounded-lg border border-border-subtle bg-surface p-5">
          <h2 className="text-xl font-semibold text-accent-primary mb-2">{h}</h2>
          <p className="text-text-secondary">{p}</p>
        </div>
      ))}
    </Container>
  )
}
