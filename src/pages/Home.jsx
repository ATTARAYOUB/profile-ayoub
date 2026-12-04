import React from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n'

const islands = [
  { to: '/about', label: 'About', icon: '🧭' },
  { to: '/skills', label: 'Skills', icon: '⚔️' },
  { to: '/projects', label: 'Projects', icon: '🚀' },
  { to: '/experience', label: 'Experience', icon: '📜' },
  { to: '/education', label: 'Education', icon: '🎓' },
  { to: '/contact', label: 'Contact', icon: '📡' },
]

export default function Home() {
  const { t } = useLang()
  return (
    <div className="space-y-10">
      <section className="grid md:grid-cols-[260px_1fr] gap-6">
        <aside className="bg-[#151B38] border border-[#00D9FF]/30 rounded-xl p-5">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#00D9FF] to-[#9B5CFF] mb-3" />
          <h2 className="text-center font-bold text-[#F5F7FF]">Ayoub Attar</h2>
          <p className="text-center text-sm text-[#AAB5D1]">{t('char_role')}</p>
          <div className="mt-4 space-y-2 text-sm text-[#AAB5D1]">
            <div>{t('char_loc')}</div>
            <div>{t('char_exp')}</div>
            <div>{t('char_edu')}</div>
          </div>
        </aside>
        <div className="space-y-6">
          <div className="text-center md:text-left">
            <p className="text-[#00D9FF] tracking-widest text-xs mb-2">{t('welcome')}</p>
            <h1 className="text-5xl font-bold text-[#F5F7FF] mb-2">{t('name')}</h1>
            <p className="text-xl text-[#AAB5D1] mb-4">{t('subtitle')}</p>
            <p className="text-[#AAB5D1] max-w-2xl mb-6">{t('intro')}</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/projects" className="px-6 py-3 bg-[#00D9FF] text-black rounded font-semibold hover:opacity-90">{t('press_start')}</Link>
              <a href="/cv.pdf" className="px-6 py-3 border border-[#9B5CFF] text-[#C58BFF] rounded hover:bg-[#9B5CFF]/10">{t('download_cv')}</a>
            </div>
          </div>
          <div className="bg-[#151B38] border border-[#9B5CFF]/30 rounded-xl p-5">
            <h3 className="text-[#9B5CFF] font-semibold mb-2">{t('main_quest')}</h3>
            <p className="text-[#AAB5D1] mb-3">{t('main_quest_desc')}</p>
            <ul className="space-y-1 text-sm text-[#AAB5D1]">
              <li>• {t('obj1')}</li><li>• {t('obj2')}</li><li>• {t('obj3')}</li><li>• {t('obj4')}</li>
            </ul>
          </div>
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-bold mb-4 text-[#F5F7FF]">Explore the World</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {islands.map(i => (
            <Link key={i.to} to={i.to} className="group p-6 bg-[#151B38] border border-white/10 rounded-xl hover:border-[#00D9FF] hover:shadow-[0_0_20px_#00D9FF33] transition text-center">
              <div className="text-3xl mb-2">{i.icon}</div>
              <div className="font-semibold text-[#F5F7FF] group-hover:text-[#00D9FF]">{i.label}</div>
            </Link>
          ))}
        </div>
      </section>
      <section className="grid md:grid-cols-3 gap-4">
        {[
          { title: 'Software Engineering', desc: 'Web Applications, APIs, Databases, System Integration.' },
          { title: 'Healthcare Technology', desc: 'HL7, Pharmacy Automation, Pyxis, BD Rowa.' },
          { title: 'AI & Automation', desc: 'Intelligent Applications, Automation, Developer Tools.' },
        ].map(c => (
          <div key={c.title} className="p-5 bg-[#151B38] border border-white/10 rounded-xl">
            <h3 className="font-semibold text-[#00D9FF] mb-2">{c.title}</h3>
            <p className="text-sm text-[#AAB5D1]">{c.desc}</p>
          </div>
        ))}
      </section>
    </div>
  )
}