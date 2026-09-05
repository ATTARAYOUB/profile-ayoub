import React from 'react'
import { FiSearch, FiLayout, FiCode, FiZap } from 'react-icons/fi'

const STEPS = [
  {
    num:   '01',
    icon:  <FiSearch size={22} />,
    color: '#2563EB',
    title: 'Discover',
    desc:  'Understand your business, requirements, users, and objectives. I ask the right questions so the solution fits your actual needs.',
  },
  {
    num:   '02',
    icon:  <FiLayout size={22} />,
    color: '#0891B2',
    title: 'Plan',
    desc:  'Define the architecture, technology stack, features, milestones, and development timeline before writing a single line of code.',
  },
  {
    num:   '03',
    icon:  <FiCode size={22} />,
    color: '#7C3AED',
    title: 'Build',
    desc:  'Develop, test, and iterate. Regular updates keep you informed throughout the process. Quality and maintainability built in from the start.',
  },
  {
    num:   '04',
    icon:  <FiZap size={22} />,
    color: '#059669',
    title: 'Launch',
    desc:  'Deploy the project and provide handover documentation. Available for maintenance, improvements, and ongoing support as needed.',
  },
]

export default function HowIWork() {
  return (
    <section id="how-i-work" className="section-padding section-alt">
      <div className="section-container">

        <div className="mb-12">
          <p className="section-label">
            <FiCode size={14} /> Process
          </p>
          <h2 className="section-title">How I Work</h2>
          <div className="accent-bar" />
          <p className="section-subtitle">
            A straightforward process designed to deliver reliable results with minimal friction.
          </p>
        </div>

        {/* Steps — horizontal on lg, vertical on mobile */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((s, i) => (
            <div key={s.num} className="relative">
              {/* Connector line (desktop only, not on last) */}
              {i < STEPS.length - 1 && (
                <div
                  className="hidden lg:block absolute top-9 left-[calc(100%-1rem)] w-[calc(100%+2rem)] h-px"
                  style={{ background: 'linear-gradient(90deg, #CBD5E1, #E2E8F0)' }}
                  aria-hidden="true"
                />
              )}

              <div className="card p-5">
                {/* Step number */}
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="text-2xl font-bold"
                    style={{ color: `${s.color}40`, fontFamily: 'Poppins, sans-serif' }}
                  >
                    {s.num}
                  </span>
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ background: `${s.color}12`, color: s.color }}
                  >
                    {s.icon}
                  </div>
                </div>
                <h3
                  className="font-semibold mb-2"
                  style={{ color: s.color, fontSize: '1rem' }}
                >
                  {s.title}
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
