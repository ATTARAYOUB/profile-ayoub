import React from 'react'
import { useParams } from 'react-router-dom'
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
  'infoprolearning': {
    title: 'InfoProLearning',
    subtitle: 'Structured educational platform',
    sections: [
      ['Overview', 'A structured educational platform designed to provide accessible technical learning experiences.'],
      ['Architecture', 'React, TypeScript, Tailwind CSS frontend; Django REST Framework backend; PostgreSQL database.'],
      ['Features', 'Authentication, learning paths, course catalogue, lessons, enrollments, progress tracking, quiz system, interactive laboratories, admin dashboard.'],
    ],
  },
  'infoprosender': {
    title: 'InfoProSender',
    subtitle: 'Verified before showcase',
    sections: [
      ['Status', 'Project details are being verified. No unverified information is displayed.'],
    ],
  },
}

export default function ProjectDetail() {
  const { slug } = useParams()
  if (!cases[slug]) return <NotFound />
  const c = cases[slug] || { title: slug, subtitle: '', sections: [['Info', 'No case study available.']] }
  return (
    <div>
      <Breadcrumb items={[{to:'/',label:'Home'},{to:'/projects',label:'Projects'},{to:'#',label:c.title}]} />
      <GamePageHeader title={c.title} subtitle={c.subtitle} />
      {c.demo && <p className="mb-4"><a href={c.demo} target="_blank" rel="noopener" className="text-[#00D9FF]">Live Demo</a></p>}
      {c.sections.map(([h, p]) => (
        <div key={h} className="mb-6 bg-[#151B38] border border-white/10 rounded-xl p-5">
          <h2 className="text-xl font-semibold text-[#00D9FF] mb-2">{h}</h2>
          <p className="text-[#AAB5D1]">{p}</p>
        </div>
      ))}
    </div>
  )
}