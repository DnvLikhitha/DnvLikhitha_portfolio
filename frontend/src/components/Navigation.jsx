import { useEffect, useRef, useState } from 'react'
import { m, useScroll } from 'framer-motion'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'

const links = ['Home', 'About', 'Projects', 'Experience', 'Skills', 'Education', 'Achievements']

// Adapted from Magic UI Scroll Progress (MIT, see public/credits.txt).
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return <m.div className="progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
}

function ThemeButton() {
  const [dark, setDark] = useState(false)
  useEffect(() => setDark(document.documentElement.dataset.theme === 'dark'), [])
  function toggle() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try { localStorage.setItem('theme', theme) } catch { /* Storage can be disabled. */ }
  }
  return <button className="icon-button theme" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggle}>
    {dark ? <Sun /> : <Moon />}
  </button>
}

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const menu = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section, footer')]
    const update = () => {
      const current = sections.filter(s => s.getBoundingClientRect().top <= 140).at(-1)
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setActive(atEnd ? 'contact' : current?.id ?? 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (!open) return
    const dismiss = (e) => {
      if (!header.current.contains(e.target)) setOpen(false)
    }
    const escape = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menu.current.focus()
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <header ref={header}>
      <div className="wrap bar">
        <a className="brand" href="#home" aria-label="DNV home" onClick={() => setOpen(false)}>
          <img src="/mark.svg" width="39" height="39" alt="" /> DNV
        </a>
        <button className="icon-button menu" ref={menu} aria-expanded={open} aria-controls="navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main" id="navigation" className={open ? 'open' : ''}>
          {links.map(label => {
            const id = label.toLowerCase()
            return <a key={id} href={'#' + id} aria-current={id === active ? 'location' : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          })}
        </nav>
        <div className="actions">
          <ThemeButton />
          <a href="#contact" className="button small" onClick={() => setOpen(false)}>Contact <ArrowUpRight /></a>
        </div>
      </div>
      <ScrollProgress />
    </header>
  )
}
