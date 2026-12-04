import React from 'react'
import { Link } from 'react-router-dom'
export function GameButton({children, to, ...props}) {
  const cls = "px-4 py-2 bg-[#00D9FF] text-black rounded font-semibold hover:opacity-90 inline-block"
  if(to) return <Link to={to} className={cls} {...props}>{children}</Link>
  return <button className={cls} {...props}>{children}</button>
}
export function Breadcrumb({items}) {
  return <nav className="text-sm text-[#AAB5D1] mb-4">{items.map((it,i)=>(<span key={i}>{i>0?' / ':''}<a href={it.to} className="hover:text-[#00D9FF]">{it.label}</a></span>))}</nav>
}
export function GamePageHeader({title, subtitle}) {
  return <div className="mb-6"><h1 className="text-3xl font-bold text-[#F5F7FF]">{title}</h1>{subtitle && <p className="text-[#AAB5D1] mt-2">{subtitle}</p>}</div>
}
export function FloatingIsland({to, icon, label}) {
  return <Link to={to} className="group p-6 bg-[#151B38] border border-white/10 rounded-xl hover:border-[#00D9FF] hover:shadow-[0_0_20px_#00D9FF33] transition text-center block">
    <div className="text-3xl mb-2">{icon}</div>
    <div className="font-semibold text-[#F5F7FF] group-hover:text-[#00D9FF]">{label}</div>
  </Link>
}
export function CharacterProfile({name, role, loc, exp, edu}) {
  return <aside className="bg-[#151B38] border border-[#00D9FF]/30 rounded-xl p-5">
    <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#00D9FF] to-[#9B5CFF] mb-3" />
    <h2 className="text-center font-bold text-[#F5F7FF]">{name}</h2>
    <p className="text-center text-sm text-[#AAB5D1]">{role}</p>
    <div className="mt-4 space-y-2 text-sm text-[#AAB5D1]"><div>{loc}</div><div>{exp}</div><div>{edu}</div></div>
  </aside>
}
export function QuestPanel({title, desc, objectives}) {
  return <div className="bg-[#151B38] border border-[#9B5CFF]/30 rounded-xl p-5">
    <h3 className="text-[#9B5CFF] font-semibold mb-2">{title}</h3>
    <p className="text-[#AAB5D1] mb-3">{desc}</p>
    <ul className="space-y-1 text-sm text-[#AAB5D1]">{objectives.map((o,i)=><li key={i}>• {o}</li>)}</ul>
  </div>
}
export function ProjectMissionCard({title, desc, tech, to}) {
  return <div className="p-5 bg-[#151B38] border border-white/10 rounded-xl">
    <h3 className="font-semibold text-[#00D9FF] mb-2">{title}</h3>
    <p className="text-sm text-[#AAB5D1] mb-3">{desc}</p>
    <div className="flex flex-wrap gap-2 mb-3">{tech.map(t=><span key={t} className="text-xs px-2 py-1 bg-[#080B1A] border border-white/10 rounded">{t}</span>)}</div>
    <a href={to} className="text-sm text-[#00D9FF]">View Details →</a>
  </div>
}