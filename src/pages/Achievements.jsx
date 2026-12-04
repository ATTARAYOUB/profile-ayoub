
import { Breadcrumb } from '../components/GameUI'

import React from 'react'
import { useLang } from '../i18n'
import Container from '../components/Container'
import SectionHeader from '../components/SectionHeader'

export default function Achievements() {
  const { lang } = useLang()
  const L = (en, ar) => (lang === 'ar' ? ar : en)
  return (
    <Container>
      <Breadcrumb items={[{ to: '/', label: L('Home', 'الرئيسية') }, { to: '#', label: L('Achievements', 'الإنجازات') }]} />
      <SectionHeader label={L('Achievements', 'الإنجازات')} title={L('Achievements', 'الإنجازات')} />
      <div className="max-w-[65ch] mx-auto">
        <p className="text-text-secondary leading-relaxed">
          {L('Verified professional and technical achievements.', 'الإنجازات المهنية والتقنية الموثقة.')}
        </p>
      </div>
    </Container>
  )
}
