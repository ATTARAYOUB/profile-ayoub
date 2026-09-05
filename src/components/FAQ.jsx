import React, { useState } from 'react'
import { FiMessageCircle, FiChevronDown, FiChevronUp, FiUser } from 'react-icons/fi'

const QA = [
  {
    q: 'What services do you offer?',
    a: "I offer full-stack web development, website creation, e-commerce development, UI/frontend development, business automation tools, API & system integration, database development, security & maintenance, desktop apps, mobile apps (Flutter), and social media management.",
  },
  {
    q: 'What is your tech stack?',
    a: "Backend: Java (Spring Boot, Hibernate), Python (Django, Flask). Frontend: React, Next.js, HTML, CSS, JavaScript, Bootstrap. Mobile: Flutter & Dart. Databases: MySQL, PostgreSQL, SQL Server, Oracle, MongoDB. Tools: Git, REST APIs.",
  },
  {
    q: 'Are you available for freelance or contract work?',
    a: "Yes — I take on freelance, contract, part-time, and long-term projects. I offer project-based (fixed price), hourly/weekly, and ongoing collaboration models. Reach me at ATTAR.AYOUB@outlook.com or +212 620 834 063.",
  },
  {
    q: 'Can you build a website for my business?',
    a: "Absolutely. I build business websites, landing pages, company websites, portfolio sites, and service websites — fully responsive, with contact forms, integrations, and deployment included.",
  },
  {
    q: 'Can you build an e-commerce store?',
    a: "Yes. I develop complete e-commerce platforms with product management, shopping cart, checkout, payment integration, customer accounts, order management, inventory, and admin dashboard.",
  },
  {
    q: 'What domains do you work in?',
    a: "I work across all domains — startups, SMEs, e-commerce, SaaS, fintech, internal tools, and more. I also have professional background in healthcare IT and hospital automation, which is part of my work experience.",
  },
  {
    q: 'How do we start a project?',
    a: "Send me a short description of your project or needs, your preferred tech stack (if any), and your expected timeline and budget. I'll get back to you with my understanding of your needs, a proposed approach, and an estimate.",
  },
  {
    q: 'What is your education?',
    a: "I'm completing a Licence in Software Engineering & Information Systems (ILSI) at Université Spécialisée, Morocco (2025–present). I also hold a Specialized Technician Diploma in Software Development from ISTA NTIC (2018–2020) and 8 international certifications.",
  },
  {
    q: 'What languages do you speak?',
    a: 'Arabic (native), English (B2 Upper-Intermediate), and French (A2 Basic). I can work with international clients in English.',
  },
  {
    q: 'Where are you based, and are you open to remote work?',
    a: "Based in Casablanca, Morocco (UTC+1). I'm fully available for remote work and flexible to overlap with EU, GCC, and partial US hours. Open to relocation for the right opportunity.",
  },
  {
    q: 'How do I contact you?',
    a: "📧 ATTAR.AYOUB@outlook.com\n📱 +212 620 834 063 (WhatsApp)\n💼 linkedin.com/in/itsayoubattar\n🐙 github.com/ATTARAYOUB",
  },
]

function ChatPair({ pair }) {
  return (
    <div className="space-y-2 mb-4">
      <div className="flex items-end justify-end gap-2">
        <div className="chat-bubble-q">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[0.65rem] text-[#64748B] font-medium">You asked</span>
          </div>
          <p>{pair.q}</p>
        </div>
        <div className="w-7 h-7 rounded-full bg-[#0F172A] flex items-center justify-center flex-shrink-0">
          <FiUser size={12} className="text-white" />
        </div>
      </div>

      <div className="flex items-end gap-2">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg,#2563EB,#06B6D4)' }}
        >
          <span className="text-white text-[0.6rem] font-bold">AA</span>
        </div>
        <div className="chat-bubble-a">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[0.65rem] text-[#2563EB] font-semibold">Ayoub</span>
            <span className="text-[0.65rem] text-[#94A3B8]">answered</span>
          </div>
          <p className="whitespace-pre-line">{pair.a}</p>
        </div>
      </div>
    </div>
  )
}

function AccordionItem({ pair }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-[#E2E8F0] rounded-xl overflow-hidden mb-3">
      <button
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-[#F8FAFC] transition-colors"
        onClick={() => setOpen(v => !v)}
      >
        <span className="font-medium text-[#0F172A] text-sm pr-4">{pair.q}</span>
        {open
          ? <FiChevronUp size={16} className="text-[#2563EB] flex-shrink-0" />
          : <FiChevronDown size={16} className="text-[#94A3B8] flex-shrink-0" />}
      </button>
      {open && (
        <div className="px-5 py-4 bg-[#F8FAFC] border-t border-[#E2E8F0]">
          <p className="text-[#334155] text-sm leading-relaxed whitespace-pre-line">{pair.a}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="section-padding section-alt">
      <div className="section-container">

        <div className="mb-12">
          <p className="section-label">
            <FiMessageCircle size={14} /> FAQ
          </p>
          <h2 className="section-title">Common Questions</h2>
          <div className="accent-bar" />
          <p className="section-subtitle">
            Answers to the most common questions about services, working process, availability, and how to get started.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* Chat bubbles — desktop */}
          <div className="hidden lg:block">
            <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-sm">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg,#2563EB,#06B6D4)' }}
                >
                  <span className="text-white text-xs font-bold">AA</span>
                </div>
                <div>
                  <p className="font-semibold text-[#0F172A] text-sm">Ayoub Attar</p>
                  <p className="text-[#10B981] text-xs flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] inline-block" />
                    Available for new projects
                  </p>
                </div>
              </div>
              <div className="p-5 max-h-[520px] overflow-y-auto">
                {QA.map((pair, i) => (
                  <ChatPair key={i} pair={pair} />
                ))}
              </div>
            </div>
          </div>

          {/* Accordion — always visible */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#64748B] mb-4">
              Quick Answers
            </p>
            {QA.map((pair, i) => (
              <AccordionItem key={i} pair={pair} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
