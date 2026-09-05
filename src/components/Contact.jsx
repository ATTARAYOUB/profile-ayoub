import React, { useState } from 'react'
import {
  FiMail, FiPhone, FiLinkedin, FiGithub, FiMapPin,
  FiSend, FiCheckCircle, FiAlertCircle
} from 'react-icons/fi'

/* ── Formspree endpoint ─────────────────────────────────
   To activate real email delivery (free, 2 minutes):
   1. Go to https://formspree.io/f/new
   2. Sign in with ATTAR.AYOUB@outlook.com
   3. Create a form, copy the ID (e.g. "xpwzrqab")
   4. Replace YOUR_FORM_ID below with that ID
   Until then, the Send button falls back to mailto.
──────────────────────────────────────────────────────── */
const FORMSPREE_ID  = 'mvkorqoo'
const FORMSPREE_URL = `https://formspree.io/f/${FORMSPREE_ID}`
const DEST_EMAIL    = 'ATTAR.AYOUB@outlook.com'

const CONTACT_ITEMS = [
  {
    icon:    <FiMail size={20} />,
    label:   'Email',
    value:   'ATTAR.AYOUB@outlook.com',
    href:    'mailto:ATTAR.AYOUB@outlook.com',
    color:   'icon-box',
  },
  {
    icon:    <FiPhone size={20} />,
    label:   'Phone / WhatsApp',
    value:   '+212 620 834 063',
    href:    'tel:+212620834063',
    color:   'icon-box-teal',
  },
  {
    icon:    <FiLinkedin size={20} />,
    label:   'LinkedIn',
    value:   'linkedin.com/in/itsayoubattar',
    href:    'https://linkedin.com/in/itsayoubattar',
    color:   'icon-box',
    external: true,
  },
  {
    icon:    <FiGithub size={20} />,
    label:   'GitHub',
    value:   'github.com/ATTARAYOUB',
    href:    'https://github.com/ATTARAYOUB',
    color:   'icon-box',
    external: true,
  },
  {
    icon:    <FiMapPin size={20} />,
    label:   'Location',
    value:   'Casablanca, Morocco – Open to Remote & Relocation',
    href:    null,
    color:   'icon-box-emerald',
  },
]

export default function Contact() {
  const [form,   setForm]   = useState({ name: '', email: '', company: '', projectType: '', subject: '', message: '' })
  const [status, setStatus] = useState(null)  // null | 'sending' | 'ok' | 'error'

  const handleChange = e =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')

    if (FORMSPREE_ID !== 'YOUR_FORM_ID') {
      // Real HTTP POST → Formspree → forwarded to DEST_EMAIL
      try {
        const res = await fetch(FORMSPREE_URL, {
          method:  'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name:        form.name,
            email:       form.email,
            company:     form.company,
            projectType: form.projectType,
            subject:     form.subject || form.projectType || 'Portfolio Contact',
            message:     form.message,
          }),
        })
        if (res.ok) {
          setStatus('ok')
          setForm({ name: '', email: '', subject: '', message: '' })
        } else {
          setStatus('error')
        }
      } catch {
        setStatus('error')
      }
    } else {
      // Fallback: open mailto pre-filled
      const body    = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nProject Type: ${form.projectType}\n\n${form.message}`)
      const subject = encodeURIComponent(form.subject || form.projectType || 'Portfolio Contact')
      window.open(`mailto:${DEST_EMAIL}?subject=${subject}&body=${body}`)
      setStatus('ok')
      setForm({ name: '', email: '', subject: '', message: '' })
    }
  }

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="section-container">

        {/* Header */}
        <div className="mb-12">
          <p className="section-label">
            <FiMail size={14} /> Contact
          </p>
          <h2 className="section-title">Get In Touch</h2>
          <div className="accent-bar" />
          <p className="section-subtitle">
            I'm currently open to full‑time, part‑time, freelance, and contract opportunities.
            If you have a role or project that matches my profile, I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* ── Left: contact info ── */}
          <div className="space-y-4">
            {CONTACT_ITEMS.map((item) => (
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="contact-link"
                >
                  <span className={item.color}>{item.icon}</span>
                  <div className="min-w-0">
                    <p className="text-xs text-[#94A3B8] font-medium">{item.label}</p>
                    <p className="text-[#1E293B] text-sm font-medium truncate">{item.value}</p>
                  </div>
                </a>
              ) : (
                <div key={item.label} className="contact-link cursor-default">
                  <span className={item.color}>{item.icon}</span>
                  <div className="min-w-0">
                    <p className="text-xs text-[#94A3B8] font-medium">{item.label}</p>
                    <p className="text-[#1E293B] text-sm font-medium">{item.value}</p>
                  </div>
                </div>
              )
            ))}

            {/* Response time */}
            <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-start gap-3 mt-2">
              <FiCheckCircle size={18} className="text-[#059669] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#065F46] text-sm">Response Time</p>
                <p className="text-[#047857] text-sm mt-0.5">
                  I typically reply within 24–48 hours. For urgent matters, WhatsApp is fastest.
                </p>
              </div>
            </div>

            {/* Direct email pill */}
            <a
              href="mailto:ATTAR.AYOUB@outlook.com"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-dashed border-[#BFDBFE] text-[#2563EB] text-sm font-semibold hover:bg-[#EFF6FF] transition-colors"
            >
              <FiMail size={15} />
              ATTAR.AYOUB@outlook.com
            </a>
          </div>

          {/* ── Right: form ── */}
          <div className="card p-7">
            <h3 className="font-semibold text-[#0F172A] text-lg mb-1">Send a Message</h3>

            {/* Delivery note with linked email */}
            <p className="text-xs text-[#94A3B8] mb-6 flex items-center gap-1.5 flex-wrap">
              <FiMail size={11} className="flex-shrink-0" />
              Messages are delivered directly to&nbsp;
              <a
                href="mailto:ATTAR.AYOUB@outlook.com"
                className="text-[#2563EB] font-semibold hover:underline"
              >
                ATTAR.AYOUB@outlook.com
              </a>
            </p>

            {/* Success state */}
            {status === 'ok' && (
              <div className="mb-5 p-4 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] flex items-start gap-2.5">
                <FiCheckCircle size={16} className="text-[#059669] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-[#065F46] font-semibold">✅ Message sent successfully!</p>
                  <p className="text-xs text-[#047857] mt-0.5">
                    Thank you for reaching out — we will answer you as soon as possible.
                  </p>
                </div>
              </div>
            )}

            {/* Error state */}
            {status === 'error' && (
              <div className="mb-5 p-4 rounded-lg bg-[#FEF2F2] border border-[#FECACA] flex items-start gap-2.5">
                <FiAlertCircle size={16} className="text-[#DC2626] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-[#991B1B] font-semibold">Something went wrong</p>
                  <p className="text-xs text-[#B91C1C] mt-0.5">
                    Please email directly at{' '}
                    <a href="mailto:ATTAR.AYOUB@outlook.com" className="underline font-medium">
                      ATTAR.AYOUB@outlook.com
                    </a>
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                    Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                    Company <span className="text-[#94A3B8] font-normal">(optional)</span>
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your company or startup"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                    Project Type
                  </label>
                  <select
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="">Select a service…</option>
                    <option value="Full-Stack Web Application">Full-Stack Web Application</option>
                    <option value="Website Creation">Website Creation</option>
                    <option value="E-Commerce">E-Commerce</option>
                    <option value="UI & Frontend Development">UI &amp; Frontend Development</option>
                    <option value="Business Automation / Internal Tool">Business Automation / Internal Tool</option>
                    <option value="API & Integration">API &amp; Integration</option>
                    <option value="Mobile App (Flutter)">Mobile App (Flutter)</option>
                    <option value="Database Development">Database Development</option>
                    <option value="Social Media Management">Social Media Management</option>
                    <option value="Maintenance & Optimization">Maintenance &amp; Optimization</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1.5">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Brief project title or inquiry subject"
                  className="form-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1.5">
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your role or project…"
                  className="form-input resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary w-full justify-center"
                style={status === 'sending' ? { opacity: 0.7, cursor: 'wait' } : {}}
              >
                {status === 'sending' ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending…
                  </>
                ) : (
                  <><FiSend size={16} /> Send Message</>
                )}
              </button>

              <p className="text-xs text-center text-[#94A3B8]">
                Your message goes directly to{' '}
                <a
                  href="mailto:ATTAR.AYOUB@outlook.com"
                  className="text-[#2563EB] hover:underline font-medium"
                >
                  ATTAR.AYOUB@outlook.com
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
