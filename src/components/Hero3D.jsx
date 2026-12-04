import React, { useEffect, useRef } from 'react'

export default function Hero3D() {
  const stageRef = useRef(null)
  const cubeRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    const cube = cubeRef.current
    if (!stage || !cube) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isCoarse = window.matchMedia('(pointer: coarse)').matches
    if (prefersReduced || isCoarse) return

    let targetX = 0, targetY = 0, curX = 0, curY = 0, raf

    const onMove = (e) => {
      const rect = stage.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      targetX = nx * 18
      targetY = ny * -18
    }

    const loop = () => {
      curX += (targetX - curX) * 0.1
      curY += (targetY - curY) * 0.1
      if (cubeRef.current) {
        cubeRef.current.style.transform = `translate(-50%, -50%) rotateX(${curY}deg) rotateY(${curX}deg)`
      }
      raf = requestAnimationFrame(loop)
    }

    stage.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(loop)

    return () => {
      stage.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={stageRef} className="relative h-[420px] flex items-center justify-center">
      <div className="relative w-full max-w-[460px] h-full" style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}>
        <div ref={cubeRef} className="absolute top-1/2 left-1/2 w-[180px] h-[180px]" style={{ transform: 'translate(-50%, -50%)', transformStyle: 'preserve-3d' }}>
          <div className="cube absolute inset-0" style={{ transformStyle: 'preserve-3d', animation: 'cube-idle 8s ease-in-out infinite' }}>
            {['front','back','right','left','top','bottom'].map((face) => (
              <div key={face} className={`cube-face ${face}`} />
            ))}
          </div>
        </div>
        {['Next.js','TypeScript','Cloudflare','React','PostgreSQL','Tailwind'].map((stack, i) => (
          <div key={i} className={`orbit orbit-${i+1}`}>{stack}</div>
        ))}
      </div>
      <p className="absolute bottom-[-14px] left-1/2 -translate-x-1/2 text-xs text-text-muted tracking-wider uppercase">
        Interactive 3D stage — move your cursor
      </p>
    </div>
  )
}