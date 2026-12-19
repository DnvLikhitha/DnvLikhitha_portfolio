import { useEffect, useRef, useState } from 'react'
import {
  ArrowUp, ArrowUpRight, Award, BadgeCheck, BrainCircuit, Braces, ChartNoAxesColumn,
  Check, ChefHat, Cloud, CodeXml, Copy, Cpu, Database, GitBranch, GraduationCap,
  Layers, Mail, Medal, Network, Phone, Swords, Terminal, Trophy, Users, Zap,
} from 'lucide-react'
import { profile, experience, skills, education, achievements, certifications, profiles } from '../data/portfolio'
import { External, Section, Socials } from './Common'

const skillIcons = [Braces, BrainCircuit, Network, Layers, Database, GitBranch, Cloud, Cpu]
const awardIcons = [Trophy, Medal, Users, Zap, CodeXml, Award, Medal]
const codingIcons = [CodeXml, Terminal, ChefHat, Braces, ChartNoAxesColumn]

export function About() {
  return (
    <Section title="About Me" id="about">
      <div>{profile.about.map(text => <p key={text}>{text}</p>)}</div>
    </Section>
  )
}

export function Experience() {
  return (
    <Section title="Experience" id="experience">
      <div className="timeline">
        {experience.map(({ role, company, dates, details }) => (
          <article key={company}>
            <div className="role"><h3>{role}</h3><span>{dates}</span></div>
            <strong>{company}</strong>
            <ul>{details.map(text => <li key={text}>{text}</li>)}</ul>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section title="Technical Skills" id="skills">
      <div className="skills-grid">
        {skills.map(([category, list], i) => {
          const Icon = skillIcons[i]
          return <article key={category} className="compact frame">
            <Icon size={30} />
            <h3>{category}</h3><p>{list}</p>
          </article>
        })}
      </div>
    </Section>
  )
}

export function Education() {
  return (
    <Section title="Education" id="education">
      {education.map(([school, location, degree, dates, grade]) => (
        <article className="school" key={school}>
          <GraduationCap aria-hidden="true" size={30} />
          <div><h3>{school}, {location}</h3><p>{degree}</p></div>
          <div><strong>{grade}/10</strong><p>{dates}</p></div>
        </article>
      ))}
    </Section>
  )
}

export function Achievements() {
  return (
    <Section title="Achievements" id="achievements">
      <div className="awards">
        {achievements.map(([result, detail], i) => {
          const Icon = awardIcons[i]
          return <article className="compact frame" key={detail}>
            <Icon size={29} /><h3>{result}</h3><p>{detail}</p>
          </article>
        })}
      </div>
      <h3 className="subhead">Certifications</h3>
      <div className="cert-grid">
        {certifications.map(([name, issuer, url]) => (
          <div key={name}>
            <BadgeCheck aria-hidden="true" />
            <div>
              {url ? <External className="text-link" href={url}>{name} <ArrowUpRight size={17} /></External> : <strong>{name}</strong>}
              <p>{issuer}</p>
            </div>
          </div>
        ))}
      </div>
      <h3 className="subhead">Coding Profiles</h3>
      <div className="profile-grid">
        {profiles.map(([name, url], i) => {
          const Icon = codingIcons[i]
          return <External key={url} href={url} className="frame"><Icon size={21} />{name}<ArrowUpRight size={17} /></External>
        })}
      </div>
    </Section>
  )
}

function Email() {
  const [feedback, setFeedback] = useState('')
  const link = useRef(null)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(profile.email)
      setFeedback('Email copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(link.current)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      setFeedback('Email selected. Use your device’s Copy command.')
    }
    timer.current = setTimeout(() => setFeedback(''), 3500)
  }
  return (
    <div className="email">
      <a href={'mailto:' + profile.email} className="text-link"><Mail /><span ref={link}>{profile.email}</span></a>
      <button className="icon-button" onClick={copy} aria-label="Copy email address">
        {feedback === 'Email copied' ? <Check /> : <Copy />}
      </button>
      <span role="status">{feedback}</span>
    </div>
  )
}

export function Contact() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-main">
          <div>
            <h2>Let’s talk.</h2>
            <p>Hiring for an internship or full-time role in AI, backend, software or product engineering? I’d love to hear from you.</p>
          </div>
          <div>
            <Email />
            <a className="text-link" href={'tel:' + profile.phone.replaceAll(' ', '')}><Phone size={19} />{profile.phone}</a>
            <Socials />
          </div>
        </div>
        <div className="bottom">
          <small>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> {profile.name}</small>
          <a className="text-link" href="#home">Back to top <ArrowUp size={18} /></a>
        </div>
      </div>
    </footer>
  )
}
