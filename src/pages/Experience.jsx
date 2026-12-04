
import { Breadcrumb } from '../components/GameUI'

import React from 'react'
import { useLang } from '../i18n'
import Container from '../components/Container'
import SectionHeader from '../components/SectionHeader'

export default function Experience() {
  const { lang } = useLang()
  const L = (en, ar) => (lang === 'ar' ? ar : en)
  return (
    <Container>
      <Breadcrumb items={[{ to: '/', label: L('Home', 'الرئيسية') }, { to: '#', label: L('Experience', 'الخبرة') }]} />
      <SectionHeader label={L('Professional Journey', 'الرحلة المهنية')} title={L('Professional Experience', 'الخبرة المهنية')} />
      <div className="max-w-[65ch] mx-auto">
        <p className="text-text-secondary leading-relaxed">
          {L('5+ years in IT and healthcare technology. MHS. BD Rowa VMAX 160, Pyxis MedStation.', '5+ سنوات في تكنولوجيا المعلومات وتكنولوجيا الصحة. MHS. BD Rowa VMAX 160, Pyxis MedStation.')}
        </p>
      </div>
    </Container>
  )
}
