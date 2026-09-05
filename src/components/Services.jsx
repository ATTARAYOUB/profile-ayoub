import React from 'react'
import {
  FiCode, FiGlobe, FiShoppingCart, FiSmartphone, FiLayout,
  FiSettings, FiDatabase, FiShield, FiMonitor,
  FiArrowRight, FiMail, FiCheckCircle,
  FiShare2, FiClock, FiUsers, FiZap
} from 'react-icons/fi'
import { MdOutlineIntegrationInstructions } from 'react-icons/md'

/* ── Service cards ──────────────────────────────────────── */
const SERVICES = [
  {
    icon:    <FiCode size={24} />,
    color:   '#2563EB',
    bg:      '#EFF6FF',
    border:  '#BFDBFE',
    title:   'Full-Stack Web Development',
    desc:    'Complete web applications built from frontend to backend.',
    items: [
      'React / Next.js frontend development',
      'Java Spring Boot & Python Django/Flask backends',
      'REST API design and development',
      'Authentication, roles, and secure access control',
      'Dashboards, admin panels, and business platforms',
      'Third-party API integration',
      'Bug fixing, maintenance, and performance improvements',
    ],
  },
  {
    icon:    <FiGlobe size={24} />,
    color:   '#0891B2',
    bg:      '#F0F9FF',
    border:  '#BAE6FD',
    title:   'Website Creation',
    desc:    'Professional websites for businesses, startups, and personal brands.',
    items: [
      'Business and company websites',
      'Portfolio and personal websites',
      'Landing pages and service websites',
      'Blog websites',
      'Responsive mobile-friendly design',
      'Contact forms and email integration',
      'Deployment and domain configuration',
    ],
  },
  {
    icon:    <FiShoppingCart size={24} />,
    color:   '#059669',
    bg:      '#ECFDF5',
    border:  '#A7F3D0',
    title:   'E-Commerce Development',
    desc:    'Online stores built to help businesses sell their products.',
    items: [
      'Product and category management',
      'Shopping cart and checkout flow',
      'Customer accounts and order management',
      'Payment gateway integration',
      'Inventory management',
      'Admin dashboard',
      'Performance and security improvements',
    ],
  },
  {
    icon:    <FiShare2 size={24} />,
    color:   '#7C3AED',
    bg:      '#F5F3FF',
    border:  '#DDD6FE',
    title:   'Social Media Management',
    desc:    'Help businesses build a professional social media presence.',
    items: [
      'Facebook, Instagram, and LinkedIn management',
      'Content planning and post scheduling',
      'Captions, hashtags, and basic visual content',
      'Community engagement and page optimization',
      'Content calendars and performance monitoring',
    ],
  },
  {
    icon:    <FiLayout size={24} />,
    color:   '#EA580C',
    bg:      '#FFF7ED',
    border:  '#FED7AA',
    title:   'UI & Frontend Development',
    desc:    'Clean, responsive interfaces for web apps and websites.',
    items: [
      'React and Next.js applications',
      'Responsive layouts and landing pages',
      'Dashboard and admin interfaces',
      'Reusable component-based development',
      'Website redesigns',
      'Converting designs to functional interfaces',
    ],
  },
  {
    icon:    <FiSettings size={24} />,
    color:   '#0F172A',
    bg:      '#F8FAFC',
    border:  '#E2E8F0',
    title:   'Business Automation & Internal Tools',
    desc:    'Replace manual work with reliable custom software.',
    items: [
      'Custom business tools and workflow automation',
      'Reporting and data-entry applications',
      'File and document processing',
      'Data import/export and automated notifications',
      'Admin dashboards and custom scripts',
      'API integrations for existing workflows',
    ],
  },
  {
    icon:    <MdOutlineIntegrationInstructions size={24} />,
    color:   '#2563EB',
    bg:      '#EFF6FF',
    border:  '#BFDBFE',
    title:   'API & System Integration',
    desc:    'Connect your applications and services seamlessly.',
    items: [
      'REST API development and documentation',
      'Third-party and payment API integration',
      'Email and messaging service integrations',
      'Webhook implementation',
      'Authentication systems',
      'Data synchronization and backend services',
    ],
  },
  {
    icon:    <FiDatabase size={24} />,
    color:   '#0891B2',
    bg:      '#F0F9FF',
    border:  '#BAE6FD',
    title:   'Database Development',
    desc:    'Reliable data systems designed for performance and growth.',
    items: [
      'MySQL · PostgreSQL · SQL Server · Oracle · MongoDB',
      'Database architecture and data modeling',
      'Query development and optimization',
      'Database migrations and maintenance',
      'Backup strategies and data management',
    ],
  },
  {
    icon:    <FiShield size={24} />,
    color:   '#059669',
    bg:      '#ECFDF5',
    border:  '#A7F3D0',
    title:   'Security, Maintenance & Optimization',
    desc:    'Keep your application secure, stable, and performant.',
    items: [
      'Bug fixing and security improvements',
      'Authentication and authorization hardening',
      'Code refactoring and performance optimization',
      'Legacy application modernization',
      'Testing, documentation, and deployment support',
    ],
  },
  {
    icon:    <FiMonitor size={24} />,
    color:   '#7C3AED',
    bg:      '#F5F3FF',
    border:  '#DDD6FE',
    title:   'Desktop & Mobile Applications',
    desc:    'Custom applications for business and personal use.',
    items: [
      'Java desktop apps (Swing / JavaFX)',
      'Python desktop tools (Tkinter)',
      'Cross-platform mobile apps (Flutter / Dart)',
      'Internal business and data management tools',
      'Custom utilities and productivity applications',
    ],
  },
]

/* ── Engagement models ──────────────────────────────────── */
const ENGAGEMENT = [
  {
    icon:  <FiZap size={20} />,
    title: 'Project-Based',
    desc:  'Fixed scope, milestones, and price. Best for well-defined projects.',
    color: '#2563EB',
  },
  {
    icon:  <FiClock size={20} />,
    title: 'Hourly / Weekly',
    desc:  'Flexible development support. Pay for what you need.',
    color: '#0891B2',
  },
  {
    icon:  <FiUsers size={20} />,
    title: 'Part-Time',
    desc:  'Ongoing collaboration alongside your existing team.',
    color: '#059669',
  },
  {
    icon:  <FiBriefcase size={20} />,
    title: 'Long-Term',
    desc:  'Join your startup or company as a remote/contract developer.',
    color: '#7C3AED',
  },
]

function FiBriefcase({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
    </svg>
  )
}

export default function Services() {
  const scrollTo = id => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="services" className="section-padding section-alt">
      <div className="section-container">

        {/* ── Header ── */}
        <div className="mb-12">
          <p className="section-label">
            <FiCode size={14} /> Services
          </p>
          <h2 className="section-title">What I Can Build for You</h2>
          <div className="accent-bar" />
          <p className="section-subtitle">
            From websites to complete software solutions. I help businesses, startups, and
            entrepreneurs turn ideas into reliable digital products — from websites and
            e-commerce platforms to full-stack applications, automation tools, and custom software.
          </p>
        </div>

        {/* ── Service cards ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {SERVICES.map(s => (
            <div
              key={s.title}
              className="rounded-xl p-5 flex flex-col transition-all duration-200 hover:-translate-y-1"
              style={{
                background:   s.bg,
                border:       `1px solid ${s.border}`,
                boxShadow:    '0 1px 4px rgba(0,0,0,0.05)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = `0 6px 24px rgba(0,0,0,0.08), 0 2px 8px ${s.color}18`
                e.currentTarget.style.borderColor = `${s.color}50`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.05)'
                e.currentTarget.style.borderColor = s.border
              }}
            >
              {/* Icon + title */}
              <div className="flex items-start gap-3 mb-3">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${s.color}18`, color: s.color }}
                >
                  {s.icon}
                </div>
                <div>
                  <h3
                    className="font-semibold leading-snug"
                    style={{ color: '#0F172A', fontSize: '0.92rem' }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-[#64748B] text-xs mt-0.5 leading-snug">{s.desc}</p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px mb-3" style={{ background: `${s.color}18` }} />

              {/* Items */}
              <ul className="space-y-1.5 flex-1">
                {s.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#334155] leading-relaxed">
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                      style={{ background: s.color }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Engagement models ── */}
        <div className="mb-14">
          <h3 className="font-semibold text-[#0F172A] text-lg mb-6 text-center">
            How We Can Work Together
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ENGAGEMENT.map(e => (
              <div
                key={e.title}
                className="card p-5 text-center"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
                  style={{ background: `${e.color}15`, color: e.color }}
                >
                  {e.icon}
                </div>
                <h4 className="font-semibold text-[#0F172A] text-sm mb-1.5">{e.title}</h4>
                <p className="text-[#64748B] text-xs leading-relaxed">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA ── */}
        <div
          className="rounded-2xl p-8 text-center"
          style={{
            background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
            border: '1px solid rgba(99,148,255,0.15)',
          }}
        >
          <h3
            className="font-bold text-white mb-3"
            style={{ fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)' }}
          >
            Have a project in mind?
          </h3>
          <p className="text-[#94A3B8] mb-7 max-w-lg mx-auto text-sm leading-relaxed">
            Let's discuss what you're building. I'll get back to you with my understanding
            of your needs, a proposed approach, and an estimate.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => scrollTo('contact')}
              className="btn-emerald"
            >
              <FiMail size={16} /> Start a Project
            </button>
            <button
              onClick={() => scrollTo('projects')}
              className="btn-secondary"
              style={{ color: '#60A5FA', borderColor: '#60A5FA' }}
            >
              View My Work <FiArrowRight size={15} />
            </button>
          </div>
          <p className="text-[#475569] text-xs mt-5">
            Open to freelance, contract, part-time, and long-term collaborations.
          </p>
        </div>

      </div>
    </section>
  )
}
