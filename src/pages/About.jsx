
import { Breadcrumb } from '../components/GameUI'

import React from 'react'
import { useLang } from '../i18n'
import Container from '../components/Container'
import SectionHeader from '../components/SectionHeader'

export default function About() {
  const { lang } = useLang()
  const L = (en, ar) => (lang === 'ar' ? ar : en)
  return (
    <Container>
      <Breadcrumb items={[{ to: '/', label: L('Home', 'الرئيسية') }, { to: '#', label: L('About', 'نبذة') }]} />
      <SectionHeader label={L('About', 'نبذة')} title={L('About My Journey', 'عن رحلتي')} />
      <div className="max-w-[65ch] mx-auto">
        <p className="text-text-secondary leading-relaxed">
          {L('Software engineer with background in IT and healthcare technology.', 'مهندس برمجيات مع خلفية في تكنولوجيا المعلومات وتكنولوجيا الصحة.')}
        </p>
      </div>
    </Container>
  )
}
