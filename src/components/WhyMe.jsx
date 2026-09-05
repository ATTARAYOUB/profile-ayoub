import React from 'react'
import { FiLayers, FiTarget, FiPackage, FiClock, FiMessageCircle } from 'react-icons/fi'

const VALUES = [
  {
    icon:    <FiLayers size={22} />,
    color:   '#2563EB',
    bg:      '#EFF6FF',
    title:   'Full-Stack Expertise',
    desc:    'Frontend, backend, APIs, databases, and deployment. I handle the complete technical stack so you don\'t need to coordinate multiple developers.',
  },
  {
    icon:    <FiTarget size={22} />,
    color:   '#059669',
    bg:      '#ECFDF5',
    title:   'Business-Focused Solutions',
    desc:    'Technology designed around your business requirements — not the other way around. The goal is always a working product that solves a real problem.',
  },
  {
    icon:    <FiPackage size={22} />,
    color:   '#0891B2',
    bg:      '#F0F9FF',
    title:   'End-to-End Development',
    desc:    'From initial idea and architecture to development, testing, and deployment. You get a complete, production-ready solution.',
  },
  {
    icon:    <FiClock size={22} />,
    color:   '#7C3AED',
    bg:      '#F5F3FF',
    title:   'Flexible Collaboration',
    desc:    'Project-based, hourly, part-time, or long-term. I adapt to what works best for your team, timeline, and budget.',
  },
  {
    icon:    <FiMessageCircle size={22} />,
    color:   '#EA580C',
    bg:      '#FFF7ED',
    title:   'Clear Communication',
    desc:    'Regular updates, transparent progress reporting, and straightforward technical explanations — no jargon, no surprises.',
  },
]

export default function WhyMe() {
  return (
    <section id="why-me" className="section-padding bg-white">
      <div className="section-container">

        <div className="mb-12">
          <p className="section-label">
            <FiTarget size={14} /> Why Work With Me
          </p>
          <h2 className="section-title">What Makes the Difference</h2>
          <div className="accent-bar" />
          <p className="section-subtitle">
            Every project is different. Here's what clients consistently find valuable
            when working with me.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {VALUES.map(v => (
            <div
              key={v.title}
              className="card p-6 flex items-start gap-4"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: v.bg, color: v.color }}
              >
                {v.icon}
              </div>
              <div>
                <h3 className="font-semibold text-[#0F172A] text-sm mb-1.5">{v.title}</h3>
                <p className="text-[#64748B] text-sm leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
