import React, { useState, useRef, useEffect } from 'react'
import { FiMessageCircle, FiX, FiSend, FiMinus } from 'react-icons/fi'

/* ══════════════════════════════════════════════════════════
   KNOWLEDGE BASE — every entry has:
   · keywords  : array of words/phrases to match (scored)
   · answer    : exact reply string (supports \n for line breaks)
   The engine scores each entry by counting how many keywords
   appear in the user message and picks the highest score.
══════════════════════════════════════════════════════════ */
const KB = [

  /* ── Greetings ───────────────────────────────────────── */
  {
    keywords: ['hello','hi','hey','salut','bonjour','salam','marhaba','good morning','good afternoon','good evening','howdy','sup'],
    answer: "Hi there! 👋 I'm Ayoub's assistant.\n\nYou can ask me about:\n• Services & what Ayoub builds\n• Tech stack & skills\n• Projects & portfolio\n• Availability & pricing\n• How to get in touch\n\nWhat would you like to know?",
  },

  /* ── Services overview ───────────────────────────────── */
  {
    keywords: ['service','offer','provide','do you build','what can you','what do you','capabilities','help with','work on'],
    answer: "Ayoub offers 10 services:\n\n💻 Full-Stack Web Development\n🌐 Website Creation\n🛒 E-Commerce Development\n📱 Social Media Management\n🎨 UI & Frontend Development\n⚙️ Business Automation & Internal Tools\n🔌 API & System Integration\n🗄️ Database Development\n🔐 Security, Maintenance & Optimization\n🖥️ Desktop & Mobile Applications\n\nAsk about any specific service for more detail!",
  },

  /* ── Full-stack / web app ────────────────────────────── */
  {
    keywords: ['full stack','full-stack','fullstack','web app','web application','backend','frontend','rest api','api','spring boot','django','flask','react','next.js','nextjs'],
    answer: "For full-stack web development, Ayoub builds:\n\n• React / Next.js frontend\n• Java Spring Boot & Python Django/Flask backends\n• REST APIs with authentication & authorization\n• Dashboards, admin panels, business platforms\n• Third-party API integrations\n• Database design and integration\n\nStack: Java, Spring Boot, Python, Django, React, MySQL, MongoDB.",
  },

  /* ── Website ─────────────────────────────────────────── */
  {
    keywords: ['website','landing page','business website','company website','portfolio website','blog','personal website','web design','responsive','domain','deploy'],
    answer: "Ayoub creates professional websites including:\n\n• Business & company websites\n• Portfolio & personal websites\n• Landing pages & service websites\n• Blog websites\n• Responsive mobile-friendly design\n• Contact forms & integrations\n• Full deployment & domain configuration\n\nFrom a simple landing page to a complete company website, he handles the full process.",
  },

  /* ── E-commerce ──────────────────────────────────────── */
  {
    keywords: ['ecommerce','e-commerce','online store','shop','shopping cart','payment','checkout','product','inventory','order management','woocommerce','shopify'],
    answer: "For e-commerce development, Ayoub builds:\n\n• Product & category management\n• Shopping cart & checkout flow\n• Customer accounts & order management\n• Payment gateway integration\n• Inventory management\n• Admin dashboard\n• Responsive design & performance\n\nHe builds custom solutions tailored to your business needs.",
  },

  /* ── Social media ────────────────────────────────────── */
  {
    keywords: ['social media','instagram','facebook','linkedin','content','post','schedule','hashtag','caption','community','page management','engagement'],
    answer: "For social media management, Ayoub offers:\n\n• Facebook, Instagram & LinkedIn management\n• Content planning & post scheduling\n• Captions, hashtags & basic visual content\n• Community engagement & page optimization\n• Content calendars & performance monitoring\n\nPractical, professional social media presence for businesses and personal brands.",
  },

  /* ── UI / Frontend ───────────────────────────────────── */
  {
    keywords: ['ui','ux','frontend','interface','design','component','redesign','layout','dashboard ui','figma','convert design'],
    answer: "For UI & frontend development, Ayoub builds:\n\n• React & Next.js applications\n• Responsive layouts & landing pages\n• Dashboard & admin interfaces\n• Reusable component-based development\n• Website redesigns\n• Converting Figma/designs to working interfaces\n• Frontend performance optimization",
  },

  /* ── Automation / internal tools ────────────────────── */
  {
    keywords: ['automation','internal tool','workflow','automate','business tool','reporting','data entry','script','notification','admin tool','custom tool'],
    answer: "For business automation, Ayoub builds:\n\n• Custom business tools & workflow automation\n• Reporting and data-entry applications\n• File & document processing utilities\n• Data import/export & automated notifications\n• Admin dashboards & custom scripts\n• API integrations for existing workflows\n\nReplace repetitive manual work with reliable software.",
  },

  /* ── API integration ─────────────────────────────────── */
  {
    keywords: ['api integration','third party','webhook','payment api','stripe','paypal','email integration','whatsapp api','twilio','sync','data sync','connect systems'],
    answer: "For API & system integration, Ayoub handles:\n\n• REST API development & documentation\n• Third-party API integration\n• Payment API integration (Stripe, PayPal, etc.)\n• Email & messaging service integrations\n• Webhook implementation\n• Authentication systems (JWT, OAuth)\n• Data synchronization between systems",
  },

  /* ── Database ────────────────────────────────────────── */
  {
    keywords: ['database','mysql','postgresql','postgres','sql server','oracle','mongodb','nosql','sql','data model','migration','query','schema'],
    answer: "For database development, Ayoub works with:\n\n🗄️ MySQL · PostgreSQL · SQL Server · Oracle · MongoDB\n\nServices include:\n• Database architecture & data modeling\n• Query development & optimization\n• Database migrations\n• Backup strategies & maintenance\n• Performance tuning",
  },

  /* ── Security / maintenance ──────────────────────────── */
  {
    keywords: ['security','bug fix','maintenance','optimization','performance','refactor','legacy','modernize','authentication','authorization','testing','documentation'],
    answer: "For security & maintenance, Ayoub offers:\n\n• Bug fixing & security improvements\n• Authentication & authorization hardening\n• Code refactoring & performance optimization\n• Legacy application modernization\n• Testing, documentation & deployment support\n\nKeep your existing application secure, stable, and maintainable.",
  },

  /* ── Desktop / mobile apps ───────────────────────────── */
  {
    keywords: ['desktop app','mobile app','flutter','dart','java swing','javafx','tkinter','android','ios','cross platform','native app'],
    answer: "For desktop & mobile applications, Ayoub builds:\n\n• Java desktop apps (Swing / JavaFX)\n• Python desktop tools (Tkinter)\n• Cross-platform mobile apps (Flutter & Dart)\n• Internal business & data management tools\n• Custom utilities & productivity applications",
  },

  /* ── Tech stack / skills ─────────────────────────────── */
  {
    keywords: ['tech stack','stack','skills','technology','programming language','java','python','spring','hibernate','node','express','bootstrap','jquery'],
    answer: "Ayoub's core tech stack:\n\n🔧 Backend: Java, Spring Boot, Hibernate, Python, Django, Flask, Node.js\n🎨 Frontend: React, Next.js, HTML5, CSS3, JavaScript, Bootstrap\n📱 Mobile: Flutter & Dart\n🖥️ Desktop: Java Swing, JavaFX, Python Tkinter\n🗄️ Databases: MySQL, PostgreSQL, SQL Server, Oracle, MongoDB\n📐 Architecture: OOP, MVC, DAO, REST APIs, Git",
  },

  /* ── Projects ────────────────────────────────────────── */
  {
    keywords: ['project','portfolio','built','passmanager','banking','gestion','postwall','student','github','example','demo','work'],
    answer: "Featured projects:\n\n🔐 PassManager — Django + AES encryption password manager\n🏦 Gestion Bancaire — Java Swing + MySQL banking app (MVC)\n👨‍🎓 Gestion Étudiants — Python + Tkinter student management\n📝 PostWall — Node.js + MongoDB sticky notes app\n\nAll projects are on github.com/ATTARAYOUB\n\nMore projects including Flutter mobile apps and AI tools are in progress.",
  },

  /* ── Certifications ──────────────────────────────────── */
  {
    keywords: ['certification','certificate','ibm','coursera','udemy','linkedin learning','data science','deep learning','javascript cert','html css','english certificate','gtf'],
    answer: "Ayoub holds 8 verified certifications:\n\n1. Python Development Professional — GTF Education (2025)\n2. What Is Data Science? — IBM/Coursera (2024)\n3. Jira Project Management — Great Learning (2023)\n4. Career Skills in Software Development — LinkedIn Learning (2023)\n5. Deep Learning with Python Part 1 — Udemy (2020)\n6. JavaScript — Udemy (2020)\n7. HTML & CSS Programming — Udemy (2020)\n8. English Certificate Level 8 (B2) — Wall Street English (2020)",
  },

  /* ── Experience ──────────────────────────────────────── */
  {
    keywords: ['experience','work history','background','career','years','maintenance manager','mhs','morocco healthcare','hospital','pyxis','rowa','pharmacy automation','biomed'],
    answer: "Ayoub's professional experience (5+ years):\n\n🏥 Maintenance Manager — Morocco Healthcare Supplier (MHS)\nJanuary 2023 – Present\nInstallation & maintenance of BD Rowa VMAX 160 and Pyxis Medstation ES systems at CHU Marrakech, CHU Fès, and CHU Rabat Ibn Sina. Currently installing 3× ROWA Vmax 160 machines + Conveyor Systems.\n\n💊 IT Manager & Medical Equipment Expert\nPrivate Medical Structure, May 2022 – Feb 2023\n\n🎨 Founder & Graphic Designer — CoolWord (Redbubble)\n2022\n\n💻 Software internships in Java, web development, and IT support (2020–2021)",
  },

  /* ── Healthcare / hospital specific ─────────────────── */
  {
    keywords: ['bd rowa','vmax','pyxis','medstation','hl7','cce','hospital it','pharmacy','biomed','clinical','medtech','healthtech','conveyor','ibn sina','chu'],
    answer: "Ayoub's healthcare IT experience:\n\n🏥 Systems: BD Rowa VMAX 160, Pyxis Medstation 3500/4000/ES, SupplyStation, Conveyor Systems\n🔗 Integrations: HL7 messaging, CCE systems, HIS connectivity\n📍 Sites: CHU Marrakech, CHU Hassan II Fès, CHU Ibn Sina Rabat, Centre Hospitalier Bouida, Centre Hospitalier Chafarni\n🔧 Current mission: Installing 3× ROWA Vmax 160 + Conveyor System at CHU Rabat Ibn Sina\n\nThis healthcare domain expertise is part of his professional background and remains part of his services.",
  },

  /* ── Education ───────────────────────────────────────── */
  {
    keywords: ['education','degree','study','university','school','diploma','licence','ilsi','ista','baccalauréat','bac','student','qualification'],
    answer: "Ayoub's education:\n\n🎓 Licence ILSI — Software Engineering & Information Systems\nUniversité Spécialisée, Morocco — 2025–Present (In Progress)\n\n📜 Specialized Technician Diploma in Software Development\nISTA NTIC, Casablanca — 2018–2020\n\n📘 Baccalauréat — Experimental Sciences (Life & Earth Sciences)\nLycée Mohammed VI, Casablanca — 2017–2018",
  },

  /* ── Availability / hire ─────────────────────────────── */
  {
    keywords: ['available','hire','open to work','looking for','opportunity','job','employ','recruit','full time','part time','remote','contract'],
    answer: "Yes — Ayoub is currently available for:\n\n✅ Freelance projects (any size)\n✅ Contract work (short or long term)\n✅ Part-time collaboration\n✅ Full-time opportunities\n✅ Remote work (globally)\n✅ Relocation (EU, GCC preferred)\n\nBased in Morocco (UTC+1) — flexible to overlap with EU, GCC, and partial US hours.",
  },

  /* ── Pricing / rates ─────────────────────────────────── */
  {
    keywords: ['price','pricing','cost','rate','quote','estimate','budget','how much','charge','fee','invoice'],
    answer: "Pricing depends on project scope and complexity.\n\nEngagement models:\n• Project-based — fixed scope & price, agreed upfront\n• Hourly/weekly — flexible support\n• Part-time or long-term contract\n\nTo get a quote, send Ayoub:\n→ A short description of your project\n→ Expected timeline\n→ Budget range (if known)\n\n📧 ATTAR.AYOUB@outlook.com\n📱 +212 620 834 063 (WhatsApp)",
  },

  /* ── Process / how it works ──────────────────────────── */
  {
    keywords: ['process','how do you work','how does it work','steps','workflow','timeline','how long','delivery','milestone'],
    answer: "Ayoub's working process:\n\n01 Discover — Understand your business, requirements, and objectives\n02 Plan — Define architecture, tech stack, features, and timeline\n03 Build — Develop, test, and iterate with regular updates\n04 Launch — Deploy and provide handover documentation\n\nCommunication via Email, WhatsApp, Slack, or Teams.\nRegular updates throughout the project.",
  },

  /* ── Contact ─────────────────────────────────────────── */
  {
    keywords: ['contact','email','phone','whatsapp','linkedin','reach','message','get in touch','talk','discuss'],
    answer: "Get in touch with Ayoub:\n\n📧 ATTAR.AYOUB@outlook.com\n📱 +212 620 834 063 (WhatsApp)\n💼 linkedin.com/in/itsayoubattar\n🐙 github.com/ATTARAYOUB\n\nTypical response time: within 24–48 hours.\nFor urgent matters, WhatsApp is fastest.",
  },

  /* ── Languages spoken ────────────────────────────────── */
  {
    keywords: ['language','speak','arabic','french','english','francais','arabe','multilingual'],
    answer: "Ayoub speaks:\n\n🇲🇦 Arabic — Native\n🇬🇧 English — B2 (Upper-Intermediate)\n🇫🇷 French — A2 (Basic)\n\nHe works comfortably with international clients in English.",
  },

  /* ── Location / remote ───────────────────────────────── */
  {
    keywords: ['location','based','casablanca','morocco','relocate','remote','timezone','utc','eu','europe','gcc','gulf'],
    answer: "Ayoub is based in Casablanca, Morocco (UTC+1).\n\n• Fully available for remote work globally\n• Flexible overlap with EU and GCC time zones\n• Open to relocation for the right opportunity (EU and GCC preferred)\n\nNo timezone-related issues for EU clients.",
  },

  /* ── About Ayoub ─────────────────────────────────────── */
  {
    keywords: ['who are you','about you','about ayoub','tell me about','introduce','background','profile'],
    answer: "Ayoub Attar is a Full-Stack Developer from Casablanca, Morocco with 5+ years of experience.\n\nHe builds websites, web applications, APIs, e-commerce platforms, automation tools, and custom software for businesses, startups, and entrepreneurs.\n\nCore stack: Java, Spring Boot, Python, Django, React, Flutter\n\nHe also has a professional background in healthcare IT, hospital pharmacy automation (BD Rowa, Pyxis), and system integration — which is part of his current role at Morocco Healthcare Supplier (MHS).",
  },

  /* ── Start a project ─────────────────────────────────── */
  {
    keywords: ['start','begin','get started','new project','hire you','work together','collaborate','start a project','let\'s build','i have an idea'],
    answer: "Great! Here's how to get started:\n\nSend Ayoub a message with:\n→ A short description of your project or needs\n→ Your preferred tech stack (if any)\n→ Expected timeline\n→ Budget range (if known)\n\nHe'll respond with:\n→ His understanding of your needs\n→ A proposed technical approach\n→ Estimated timeline & cost\n\n📧 ATTAR.AYOUB@outlook.com\n📱 +212 620 834 063 (WhatsApp)\n\nOr use the Contact form on this page!",
  },

]

/* ══════════════════════════════════════════════════════════
   SCORING ENGINE
   Returns the KB entry with the most keyword matches.
   Falls back gracefully if nothing scores above 0.
══════════════════════════════════════════════════════════ */
function getBotReply(text) {
  const lower = text.toLowerCase().trim()

  let best = null
  let bestScore = 0

  for (const entry of KB) {
    const score = entry.keywords.reduce((acc, kw) => {
      return lower.includes(kw) ? acc + 1 : acc
    }, 0)
    if (score > bestScore) {
      bestScore = score
      best = entry
    }
  }

  if (best && bestScore > 0) return best.answer

  return "I'm not sure about that specific question.\n\nYou can ask me about:\n• Services Ayoub offers\n• Tech stack & skills\n• Projects & portfolio\n• Pricing & availability\n• How to start a project\n\nOr contact Ayoub directly:\n📧 ATTAR.AYOUB@outlook.com\n📱 +212 620 834 063 (WhatsApp)"
}

/* ── Suggestion chips ────────────────────────────────────── */
const SUGGESTIONS = [
  'What services do you offer?',
  'What is your tech stack?',
  'Can you build a website?',
  'How much does it cost?',
  'How do we start a project?',
]

/* ── Message bubble ──────────────────────────────────────── */
function Message({ msg }) {
  const isBot = msg.role === 'bot'
  return (
    <div className={`flex items-end gap-2 ${isBot ? '' : 'flex-row-reverse'}`}>
      {isBot && (
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mb-0.5 text-white text-[0.55rem] font-bold"
          style={{ background: 'linear-gradient(135deg,#2563EB,#06B6D4)', minWidth: 24 }}
        >
          AA
        </div>
      )}
      <div
        className="max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line"
        style={
          isBot
            ? { background: '#F1F5F9', color: '#1E293B', borderBottomLeftRadius: 4 }
            : { background: '#2563EB', color: '#ffffff', borderBottomRightRadius: 4 }
        }
      >
        {msg.text}
      </div>
    </div>
  )
}

/* ── Main widget ─────────────────────────────────────────── */
export default function Chatbot() {
  const [open,      setOpen]      = useState(false)
  const [minimised, setMinimised] = useState(false)
  const [messages,  setMessages]  = useState([
    {
      id: 0, role: 'bot',
      text: "Hi! 👋 I'm Ayoub's assistant.\n\nAsk me about services, tech stack, projects, pricing, or how to get started. I'm here to help!",
    },
  ])
  const [input,   setInput]   = useState('')
  const [typing,  setTyping]  = useState(false)
  const [unread,  setUnread]  = useState(0)
  const bottomRef = useRef(null)
  const inputRef  = useRef(null)

  useEffect(() => {
    if (open && !minimised) bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open, minimised])

  useEffect(() => {
    if (open && !minimised) {
      setTimeout(() => inputRef.current?.focus(), 100)
      setUnread(0)
    }
  }, [open, minimised])

  const sendMessage = (text) => {
    const trimmed = (text || input).trim()
    if (!trimmed) return

    setMessages(prev => [...prev, { id: Date.now(), role: 'user', text: trimmed }])
    setInput('')
    setTyping(true)

    setTimeout(() => {
      const reply = getBotReply(trimmed)
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'bot', text: reply }])
      setTyping(false)
      if (!open || minimised) setUnread(n => n + 1)
    }, 500 + Math.random() * 500)
  }

  const handleKey = e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() }
  }

  return (
    <>
      {/* ── Chat panel ── */}
      <div
        className="fixed z-[999] transition-all duration-300"
        style={{
          bottom: '90px',
          right: '24px',
          width: 'min(370px, calc(100vw - 32px))',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transform: open ? 'translateY(0) scale(1)' : 'translateY(12px) scale(0.97)',
          transformOrigin: 'bottom right',
        }}
      >
        <div
          className="rounded-2xl overflow-hidden flex flex-col"
          style={{
            background: '#ffffff',
            boxShadow: '0 8px 40px rgba(0,0,0,0.16), 0 2px 8px rgba(0,0,0,0.08)',
            border: '1px solid #E2E8F0',
            height: minimised ? 'auto' : '500px',
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-4 py-3 flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,#0F172A,#1E293B)' }}
          >
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: 'linear-gradient(135deg,#2563EB,#06B6D4)' }}
                >
                  AA
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#10B981] rounded-full border-2 border-[#1E293B]" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold leading-none">Ayoub's Assistant</p>
                <p className="text-[#10B981] text-xs mt-0.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] inline-block" />
                  Online — ask me anything
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setMinimised(v => !v)}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[#94A3B8] hover:text-white hover:bg-white/10 transition-colors"
                aria-label={minimised ? 'Expand' : 'Minimise'}
              >
                <FiMinus size={14} />
              </button>
              <button
                onClick={() => setOpen(false)}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[#94A3B8] hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close"
              >
                <FiX size={14} />
              </button>
            </div>
          </div>

          {!minimised && (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ background: '#F8FAFC' }}>
                {messages.map(msg => <Message key={msg.id} msg={msg} />)}
                {typing && (
                  <div className="flex items-end gap-2">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[0.55rem] font-bold flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg,#2563EB,#06B6D4)' }}
                    >
                      AA
                    </div>
                    <div className="px-3.5 py-2.5 rounded-2xl bg-[#F1F5F9]" style={{ borderBottomLeftRadius: 4 }}>
                      <div className="flex gap-1 items-center h-4">
                        {[0,1,2].map(i => (
                          <span
                            key={i}
                            className="w-1.5 h-1.5 rounded-full bg-[#94A3B8]"
                            style={{ animation: `cbBounce 1.2s ease-in-out ${i*0.2}s infinite` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <div ref={bottomRef} />
              </div>

              {/* Suggestion chips */}
              {messages.length <= 2 && (
                <div
                  className="px-4 py-2 flex gap-2 overflow-x-auto flex-shrink-0 border-t border-[#E2E8F0]"
                  style={{ scrollbarWidth: 'none', background: '#ffffff' }}
                >
                  {SUGGESTIONS.map(s => (
                    <button
                      key={s}
                      onClick={() => sendMessage(s)}
                      className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border border-[#BFDBFE] text-[#2563EB] bg-[#EFF6FF] hover:bg-[#DBEAFE] transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className="px-3 py-3 border-t border-[#E2E8F0] flex items-center gap-2 flex-shrink-0 bg-white">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Ask me anything…"
                  className="flex-1 text-sm outline-none px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#1E293B] placeholder-[#94A3B8] focus:border-[#2563EB] focus:bg-white transition-colors"
                />
                <button
                  onClick={() => sendMessage()}
                  disabled={!input.trim()}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white transition-all flex-shrink-0"
                  style={{
                    background: input.trim() ? '#2563EB' : '#CBD5E1',
                    cursor: input.trim() ? 'pointer' : 'default',
                  }}
                  aria-label="Send"
                >
                  <FiSend size={15} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ── Floating button ── */}
      <button
        onClick={() => { setOpen(v => !v); setMinimised(false); setUnread(0) }}
        className="fixed z-[999] flex items-center justify-center rounded-full text-white transition-all duration-300"
        style={{
          bottom: '24px',
          right: '24px',
          width: 56, height: 56,
          background: open ? '#1E293B' : 'linear-gradient(135deg,#2563EB,#06B6D4)',
          boxShadow: '0 4px 20px rgba(37,99,235,0.4)',
        }}
        aria-label={open ? 'Close chat' : "Chat with Ayoub's assistant"}
      >
        {open ? <FiX size={22} /> : <FiMessageCircle size={22} />}

        {!open && unread > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#EF4444] text-white text-[0.65rem] font-bold flex items-center justify-center">
            {unread}
          </span>
        )}
        {!open && (
          <span
            className="absolute inset-0 rounded-full"
            style={{ animation: 'cbPulse 2.5s ease-out infinite', border: '2px solid rgba(37,99,235,0.5)' }}
            aria-hidden="true"
          />
        )}
      </button>

      <style>{`
        @keyframes cbBounce {
          0%, 80%, 100% { transform: translateY(0); }
          40%            { transform: translateY(-5px); }
        }
        @keyframes cbPulse {
          0%   { transform: scale(1);    opacity: 0.7; }
          70%  { transform: scale(1.55); opacity: 0; }
          100% { transform: scale(1.55); opacity: 0; }
        }
      `}</style>
    </>
  )
}
