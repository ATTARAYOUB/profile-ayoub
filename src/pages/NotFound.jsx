import React from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n'
export default function NotFound() {
  const { t } = useLang()
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-bold text-[#00D9FF] mb-4">404</h1>
      <p className="text-[#AAB5D1] mb-6">Page Not Found</p>
      <div className="flex justify-center gap-4">
        <Link to="/" className="px-6 py-3 bg-[#00D9FF] text-black rounded font-semibold">Home</Link>
        <Link to="/projects" className="px-6 py-3 border border-[#9B5CFF] text-[#C58BFF] rounded">Projects</Link>
      </div>
    </div>
  )
}