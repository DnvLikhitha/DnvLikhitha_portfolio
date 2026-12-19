import { Bot, FileText, Languages, Mic, CodeXml, BriefcaseBusiness, Check, Search, Network, Database, UserRoundCheck } from 'lucide-react'

function Block({ x, y, icon: Icon, fill = '#fff', size = 60, angle = 0 }) {
  const r = size / 2
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x={4-r} y={5-r} width={size} height={size} rx="12" fill="#161616" />
      <rect x={-r} y={-r} width={size} height={size} rx="12" fill={fill} />
      <Icon x={-r * .58} y={-r * .58} size={size * .58} />
    </g>
  )
}

function Agents() {
  return <>
    <path d="M95 55H158V145H95M158 100H342V55H404M342 100V145H404" strokeDasharray="6 6" />
    <Block x={250} y={100} icon={Network} size={95} angle={-6} />
    <Block x={95} y={55} icon={Bot} angle={5} fill="#cfbcff" />
    <Block x={95} y={145} icon={Database} angle={-8} />
    <Block x={404} y={55} icon={Bot} angle={-5} />
    <Block x={404} y={145} icon={UserRoundCheck} angle={8} fill="#a0ebce" />
  </>
}

function SearchDocs() {
  return <>
    <path d="M94 100H406" strokeDasharray="5 7" />
    <Block x={98} y={100} icon={Languages} angle={-6} />
    <g transform="translate(178,34) rotate(-7,70,66)">
      <rect width="135" height="134" x="12" y="7" rx="9" fill="#181818" />
      <rect width="135" height="134" rx="9" fill="#fff" />
      <rect x="19" y="22" width="51" height="13" fill="#ffda37" />
      <path d="M20 55H108M20 72H90M20 89H110M20 106H80" />
    </g>
    <circle cx="295" cy="117" r="29" fill="#a0ebce" />
    <Search x={255} y={77} size={97} />
    <Block x={414} y={100} icon={Check} angle={7} fill="#ffda37" />
  </>
}

function Voice() {
  const heights = [12,30,48,82,54,24,63,108,52,20,47,74,28,12]
  return <>
    <Block x={90} y={100} icon={Mic} angle={-9} size={78} fill="#ffb99d" />
    {heights.map((height, i) => <path key={i} d={`M${165 + i*13} ${100-height/2}v${height}`} strokeWidth="6" />)}
    <Block x={410} y={100} icon={CodeXml} angle={8} size={78} />
  </>
}

function Match() {
  return <>
    <path d="M130 100H370" strokeDasharray="7 8" />
    <Block x={122} y={100} icon={FileText} size={98} angle={-9} />
    <Block x={378} y={100} icon={BriefcaseBusiness} size={98} angle={8} fill="#ffda37" />
    <circle cx="253" cy="104" r="35" fill="#171717" />
    <circle cx="250" cy="100" r="35" fill="#a0ebce" />
    <Check x={227} y={77} size={46} />
  </>
}

const illustrations = { agents: Agents, search: SearchDocs, voice: Voice, match: Match }

export default function ProjectArt({ art }) {
  const Illustration = illustrations[art]
  return (
    <div className={'art ' + art} aria-hidden="true">
      <svg viewBox="0 0 500 200" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <Illustration />
      </svg>
    </div>
  )
}
