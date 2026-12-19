import { ArrowDown, BriefcaseBusiness, CodeXml, GraduationCap, Users } from 'lucide-react'
import { profile, stats } from '../data/portfolio'
import { Socials } from './Common'

const statIcons = [GraduationCap, CodeXml, BriefcaseBusiness, Users]

function Portrait() {
  return (
    <div className="portrait">
      <svg className="swoop" aria-hidden="true" viewBox="0 0 126 91" fill="none">
        <path d="M4 81C27 80 63 40 42 32C18 24 29 86 84 48Q104 34 115 9M90 16Q104 12 116 5L120 31" />
      </svg>
      <svg className="sparks" viewBox="0 0 80 84" aria-hidden="true">
        <path d="M30 2Q33 31 56 34Q32 36 30 66Q26 37 4 34Q26 31 30 2Z" />
        <path d="M62 48Q63 61 76 64Q63 66 62 80Q60 66 49 64Q60 62 62 48Z" />
      </svg>
      <div className="polaroid">
        <img className="photo" src="/likhitha-900.webp" srcSet="/likhitha-480.webp 480w, /likhitha-900.webp 900w"
          sizes="(max-width: 760px) 78vw, 390px" alt={profile.name} width="900" height="1193" fetchPriority="high" />
        <div className="signature" aria-hidden="true">Likhitha
          <svg viewBox="0 0 42 40"><path d="M19 35C12 23 -1 18 4 9Q10 -1 19 14C30 -8 48 4 31 22Z" /></svg>
        </div>
        <svg className="smile" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="46" strokeWidth="3" />
          <g fill="#121212" stroke="none">
            <ellipse cx="36" cy="39" rx="4.6" ry="11" />
            <ellipse cx="64" cy="39" rx="4.6" ry="11" />
          </g>
          <path d="M23 56C32 86 69 86 77 56M19 58L27 54M73 54L81 58" fill="none" strokeWidth="4" />
        </svg>
      </div>
    </div>
  )
}

export default function Hero() {
  const [initials, first, last] = profile.name.split(' ')
  return (
    <section id="home" aria-label="Introduction">
      <div className="wrap">
        <div className="hero">
          <div className="intro">
            <div className="availability">
              <span className="status">{profile.status}</span>
              <span className="batch"><GraduationCap size={18} />{profile.batch}</span>
            </div>
            <h1>{initials} <span>{first}</span><br />{last}.</h1>
            <p className="headline">{profile.headline.replace('AI Systems', 'AI\u00a0Systems')}</p>
            <p className="description">{profile.intro}</p>
            <a className="button" href="#projects">View Projects <ArrowDown /></a>
            <Socials contact />
          </div>
          <Portrait />
        </div>
        <dl className="stats frame">
          {stats.map(([number, label, suffix], index) => {
            const Icon = statIcons[index]
            return <div key={label} className="stat">
              <dt><span className="tile"><Icon /></span>{label}</dt>
              <dd>{number}{suffix && <small>{suffix}</small>}</dd>
            </div>
          })}
        </dl>
      </div>
    </section>
  )
}
