import { useEffect, useRef } from 'react'

export default function useTilt(maxTilt = 6) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isCoarse = window.matchMedia('(pointer: coarse)').matches
    if (prefersReduced || isCoarse) return

    let raf
    const onMove = (e) => {
      cancelAnimationFrame(raf)
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const cx = rect.width / 2
      const cy = rect.height / 2
      const rotY = ((x - cx) / cx) * maxTilt
      const rotX = -((y - cy) / cy) * maxTilt
      el.style.setProperty('--mx', `${(x / rect.width) * 100}%`)
      el.style.setProperty('--my', `${(y / rect.height) * 100}%`)
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02,1.02,1)`
      })
    }
    const onLeave = () => {
      cancelAnimationFrame(raf)
      el.style.transform = ''
      el.style.setProperty('--mx', '50%')
      el.style.setProperty('--my', '50%')
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [maxTilt])

  return ref
}