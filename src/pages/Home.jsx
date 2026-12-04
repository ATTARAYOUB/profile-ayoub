
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n'
import Container from '../components/Container'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import Hero3D from '../components/Hero3D'
import ProjectCard from '../components/ProjectCard'
import ProjectFilter from '../components/ProjectFilter'

const projects = [
  {
    title: 'HL7 Inspector',
    tech: ['React', 'Vercel'],
    challenge: 'Healthcare integrations require inspecting and validating HL7 messages quickly.',
    solution: 'Built a web-based HL7 message inspector with parsing and validation.',
    impact: 'Live demo available for real-time HL7 message inspection.',
    demo: 'https://hl7-inspector-nu.vercel.app',
    category: 'frontend',
  },
]

const expertise = [
  { title: 'Software Engineering', desc: 'Web Applications, APIs, Databases, System Integration.' },
  { title: 'Healthcare IT', desc: 'HL7 Integration, Pharmacy Automation, Clinical Systems.' },
  { title: 'Medical Automation', desc: 'BD Rowa, Pyxis Medstation, Hospital Pharmacy Systems.' },
  { title: 'System Integration', desc: 'Connecting clinical systems, data exchange, interoperability.' },
  { title: 'Field Engineering', desc: 'On-site deployment, maintenance, and technical support.' },
]

const skills = ['Java', 'Spring Boot', 'Python', 'Django', 'React', 'TypeScript', 'PostgreSQL', 'Cloudflare']

export default function Home() {
  const { lang } = useLang()
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter)
  const filters = [
    { value: 'all', label: lang === 'ar' ? 'الكل' : 'All' },
    { value: 'frontend', label: lang === 'ar' ? 'واجهة أمامية' : 'Frontend' },
  ]

  const L = (en, ar) => (lang === 'ar' ? ar : en)

  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)' }}>
        <Container className="relative z-10 py-16 md:py-24">
          <div className="grid md:grid-cols-[1fr_430px] gap-12 items-center">
            <div className="max-w-[560px]">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-secondary/16 border border-accent-secondary/35 text-accent-secondary text-xs font-bold tracking-widest uppercase mb-6">
                <span className="w-2 h-2 rounded-full bg-accent-secondary shadow-[0_0_12px_var(--glow-violet)]" />
                {L('Available for Select MVPs & Builds', 'متاح لـ MVP ومشاريع مختارة')}
              </span>
              <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.1] tracking-[-0.03em] text-text-primary mb-4">
                {L('Ayoub Attar — Full-Stack Developer', 'أيوب عطار — مطور ويب متكامل')}
              </h1>
              <p className="text-text-secondary text-lg mb-6 max-w-[65ch]">
                {L('I build fast, scalable web applications and MVPs that turn ideas into revenue-ready products.', 'أبني تطبيقات ويب سريعة وقابلة للتوسع تحول أفكارك إلى منتجات رقمية جاهزة للإطلاق والنمو.')}
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <Link to="/projects"><Button variant="primary">{L('View Projects', 'عرض الأعمال')}</Button></Link>
                <Link to="/contact"><Button variant="outline">{L('Contact Me', 'تواصل معي')}</Button></Link>
              </div>
              <div className="flex gap-6 flex-wrap">
                <div className="flex flex-col"><span className="font-mono text-lg font-bold text-text-primary">Full-Stack</span><span className="text-xs text-text-muted uppercase tracking-wider">{L('Web & APIs', 'ويب وواجهات برمجية')}</span></div>
                <div className="flex flex-col"><span className="font-mono text-lg font-bold text-text-primary">Fast MVP</span><span className="text-xs text-text-muted uppercase tracking-wider">{L('Delivery', 'التسليم')}</span></div>
                <div className="flex flex-col"><span className="font-mono text-lg font-bold text-text-primary">Cloudflare</span><span className="text-xs text-text-muted uppercase tracking-wider">{L('Modern Stack', 'بنية تقنية حديثة')}</span></div>
              </div>
            </div>
            <Hero3D />
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeader label={L('Featured Work', 'أبرز الأعمال')} title={L('Selected Case Studies', 'دراسات حالة مختارة')} description={L("A snapshot of products I've designed and built.", 'لمحة عن منتجات صممتها وبنيتها.')} />
          <ProjectFilter filters={filters} active={filter} onChange={setFilter} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <ProjectCard key={i} title={p.title} tech={p.tech} challenge={p.challenge} solution={p.solution} impact={p.impact} onDemo={() => window.open(p.demo, '_blank')} />
            ))}
          </div>
        </Container>
      </section>

      {/* Professional Expertise */}
      <section className="py-16" style={{ background: 'rgba(14, 19, 32, 0.5)' }}>
        <Container>
          <SectionHeader label={L('Professional Expertise', 'الخبرة المهنية')} title={L('Areas of Expertise', 'مجالات التخصص')} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertise.map((e, i) => (
              <div key={i} className="p-6 rounded-lg border border-border-subtle bg-surface">
                <h3 className="text-lg font-bold text-accent-primary mb-2">{e.title}</h3>
                <p className="text-sm text-text-secondary">{e.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Technical Skills Preview */}
      <section className="py-16">
        <Container>
          <SectionHeader label={L('Technical Skills', 'المهارات التقنية')} title={L('Skills Preview', 'معاينة المهارات')} />
          <div className="flex flex-wrap gap-3 justify-center">
            {skills.map((s, i) => (
              <span key={i} className="font-mono text-sm font-bold px-4 py-2 rounded-lg bg-elevated border border-border-subtle text-text-secondary">{s}</span>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link to="/skills" className="text-accent-primary hover:underline text-sm font-medium">{L('View all skills →', 'عرض جميع المهارات →')}</Link>
          </div>
        </Container>
      </section>

      {/* Professional Journey Preview */}
      <section className="py-16" style={{ background: 'rgba(14, 19, 32, 0.5)' }}>
        <Container>
          <SectionHeader label={L('Professional Journey', 'الرحلة المهنية')} title={L('Experience', 'الخبرة')} />
          <p className="text-text-secondary text-center mb-6 max-w-[65ch] mx-auto">
            {L('5+ years of experience in software engineering and healthcare technology.', '5+ سنوات من الخبرة في هندسة البرمجيات وتكنولوجيا الصحة.')}
          </p>
          <div className="text-center">
            <Link to="/experience"><Button variant="outline">{L('View Full Experience', 'عرض الخبرة الكاملة')}</Button></Link>
          </div>
        </Container>
      </section>

      {/* Contact CTA */}
      <section className="py-16">
        <Container>
          <div className="text-center max-w-[600px] mx-auto">
            <h2 className="text-[clamp(1.6rem,3vw,2.35rem)] leading-tight mb-4 text-text-primary">{L("Let's Build Something Great", 'لنُنشئ شيئًا عظيماً معًا')}</h2>
            <p className="text-text-secondary mb-6">{L('Available for select MVPs and freelance builds. Reach out to start a conversation.', 'متاح للمنتجات الأولية المختارة والأعمال المستقلة. تواصل لبدء محادثة.')}</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href="mailto:ATTAR.AYOUB@outlook.com"><Button variant="primary">{L('Email Me', 'راسلني')}</Button></a>
              <a href="https://linkedin.com/in/itsayoubattar" target="_blank" rel="noopener"><Button variant="outline">LinkedIn</Button></a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
