import { m, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/portfolio'

export function External({ href, children, ...props }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
}

export function Socials({ contact = false }) {
  return (
    <div className="socials">
      <External href={profile.github}><Github /> GitHub <ArrowUpRight /></External>
      <External href={profile.linkedin}><Linkedin /> LinkedIn <ArrowUpRight /></External>
      {contact && <a href="#contact"><Mail /> Contact <ArrowUpRight /></a>}
    </div>
  )
}

export function Section({ id, title, children }) {
  const reduced = useReducedMotion()
  return (
    <section id={id} aria-labelledby={id + '-title'} className="section wrap">
      <m.h2 id={id + '-title'} initial={false} whileInView={reduced ? undefined : { y: [12, 0], opacity: [0.5, 1] }}
        viewport={{ once: true }} transition={{ duration: 0.42 }}>
        {title}
      </m.h2>
      {children}
    </section>
  )
}
