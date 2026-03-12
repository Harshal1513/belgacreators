import { useEffect, useRef } from 'react'

export default function Cursor() {
  const curRef = useRef(null)
  const ringRef = useRef(null)
  const mx = useRef(0), my = useRef(0)
  const rx = useRef(0), ry = useRef(0)
  const lastTrail = useRef(0)

  useEffect(() => {
    const COLORS = ['#E8431A', '#7B2FE0', '#E040A0', '#0D0D0D']
    let raf

    const onMove = (e) => {
      mx.current = e.clientX
      my.current = e.clientY
      if (curRef.current) {
        curRef.current.style.left = e.clientX + 'px'
        curRef.current.style.top = e.clientY + 'px'
      }
      const now = Date.now()
      if (now - lastTrail.current > 60) {
        lastTrail.current = now
        const d = document.createElement('div')
        d.className = 'cursor-trail'
        d.style.left = e.clientX + 'px'
        d.style.top = e.clientY + 'px'
        d.style.background = COLORS[Math.floor(Math.random() * COLORS.length)]
        document.body.appendChild(d)
        setTimeout(() => d.remove(), 650)
      }
    }

    const lerp = () => {
      rx.current += (mx.current - rx.current) * 0.11
      ry.current += (my.current - ry.current) * 0.11
      if (ringRef.current) {
        ringRef.current.style.left = rx.current + 'px'
        ringRef.current.style.top = ry.current + 'px'
      }
      raf = requestAnimationFrame(lerp)
    }

    const grow = () => document.body.classList.add('cursor-grow')
    const shrink = () => document.body.classList.remove('cursor-grow')

    document.addEventListener('mousemove', onMove)
    const interactives = document.querySelectorAll('button,a,[data-cursor],[role="button"]')
    interactives.forEach(el => { el.addEventListener('mouseenter', grow); el.addEventListener('mouseleave', shrink) })
    raf = requestAnimationFrame(lerp)

    // MutationObserver to attach to new elements
    const mo = new MutationObserver(() => {
      document.querySelectorAll('button,a,[data-cursor],[role="button"]').forEach(el => {
        el.removeEventListener('mouseenter', grow)
        el.removeEventListener('mouseleave', shrink)
        el.addEventListener('mouseenter', grow)
        el.addEventListener('mouseleave', shrink)
      })
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      mo.disconnect()
    }
  }, [])

  return (
    <>
      <div id="cursor" ref={curRef}>
        <svg viewBox="0 0 28 28" fill="none">
          <path d="M14 2L15.8 10.2L24 12L15.8 13.8L14 22L12.2 13.8L4 12L12.2 10.2L14 2Z" fill="#0D0D0D" stroke="#0D0D0D" strokeWidth="0.5"/>
          <circle cx="14" cy="14" r="2.5" fill="white"/>
        </svg>
      </div>
      <div id="cursor-ring" ref={ringRef}>
        <svg viewBox="0 0 52 52" fill="none">
          <path d="M26 4L27.8 18.2L42 20L27.8 21.8L26 36L24.2 21.8L10 20L24.2 18.2L26 4Z" fill="none" stroke="#0D0D0D" strokeWidth="1.5" opacity="0.4"/>
          <circle cx="26" cy="4" r="2" fill="#E8431A" opacity="0.6"/>
          <circle cx="48" cy="26" r="1.5" fill="#7B2FE0" opacity="0.5"/>
          <circle cx="26" cy="48" r="2" fill="#E8431A" opacity="0.6"/>
          <circle cx="4" cy="26" r="1.5" fill="#7B2FE0" opacity="0.5"/>
        </svg>
      </div>
    </>
  )
}
