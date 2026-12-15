import AgentGraph from './AgentGraph'
import './portfolio.css'
import { useEffect, useState } from 'react'
import { Profile, Career } from './Profile'
import Evidence from './Evidence'
import PrintRecord from './PrintRecord'
import Skills from './Skills'
import projects from './projects.json'
import records from './records.json'

const navigation = [
  ['profile', '프로필'],
  ['projects', '프로젝트'],
  ['ai-voice', 'Case Study'],
  ['trouble', '트러블슈팅'],
  ['skills', 'AI Skills'],
  ['career', '경력·교육'],
]
const printOrder = ['profile', 'projects', 'ai-voice', 'trouble', 'aide', 'uwb', 'skills', 'career']
const categories = [...new Set(projects.map((project) => project.category))]
const ids = new Set([...printOrder, ...projects.map((project) => project.id)])

function ProjectList() {
  const [filter, setFilter] = useState('')
  return (
    <>
      <header>
        <small>PROJECT INDEX</small>
        <h1>프로젝트 목록</h1>
      </header>
      <div className="filters web">
        {['', ...categories].map((category) => (
          <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>
            {category || '전체 ' + projects.length + '건'}
          </button>
        ))}
      </div>
      {categories.map((category) => (
        <div className="group" key={category} hidden={!!filter && filter !== category}>
          <h2>{category}</h2>
          {projects
            .filter((p) => p.category === category)
            .map((p) => (
              <a key={p.id} className="line" href={'#' + p.id}>
                <span>
                  <b>{p.name}</b>
                  <span className="purpose">{p.purpose}</span>
                </span>
                <span className="projectRole">{p.role}</span>
                <span className="projectOutcome">{p.summary}</span>
              </a>
            ))}
        </div>
      ))}
    </>
  )
}

function Definitions({ items }) {
  return (
    <dl>
      {items.map(([name, description]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{description}</dd>
        </div>
      ))}
    </dl>
  )
}

function CaseStudy({ project: p }) {
  const record = records[p.id]
  return (
    <>
      <a href="#projects" className="web back">
        ← 프로젝트 목록
      </a>
      <header>
        <small>ENGINEERING CASE STUDY</small>
        <h1>{p.name}</h1>
        <p className="purpose">{p.purpose}</p>
      </header>
      <div className="meta">
        {[
          ['기간 / 과정', p.period],
          ['역할', p.role],
          ['주요 기술', p.stack],
        ].map(([label, value]) => (
          <div key={label}>
            <small>{label}</small>
            <b>{value}</b>
          </div>
        ))}
      </div>
      <div className="grid two">
        <div>
          <h3>{p.problemLabel}</h3>
          <p>{p.problem}</p>
        </div>
        <div>
          <h3>개인 기여</h3>
          <p>{p.contribution}</p>
        </div>
      </div>
      {['aivle-minip2', 'aivle-minip3'].includes(p.id) ? (
        <AgentGraph projectId={p.id} />
      ) : (
        <>
          <h2>{p.heading}</h2>
          {p.description && <p>{p.description}</p>}
          {p.flows.map((steps) => (
            <div className="flow" key={steps[0]}>
              {steps.map((step) => <span key={step}>{step}</span>)}
            </div>
          ))}
        </>
      )}
      {!printOrder.includes(p.id) && <h2>{p.summary}</h2>}
      <Evidence id={p.id} />
      <details className="web" open={!printOrder.includes(p.id)}>
        <summary>세부 구현과 기술 선택 근거</summary>
        <ul>
          {p.implementation.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {p.decisions.length > 0 && <Definitions items={p.decisions} />}
      </details>
      {record && (
        <a className="web back" href={'#trouble/' + p.id}>
          이 프로젝트의 문제 해결 기록 {record.items.length}건 →
        </a>
      )}
      {['aide', 'aivle-minip2', 'aivle-minip3'].includes(p.id) && (
        <div className="web">
          <a className="back" href="#skills">
            AI 에이전트 활용과 구현 사례 →
          </a>
        </div>
      )}
    </>
  )
}

function Troubleshooting({ selected }) {
  const id = Object.hasOwn(records, selected) ? selected : 'ai-voice'
  const record = records[id]
  return (
    <>
      <div className="web">
        <header>
          <small>ENGINEERING NOTES</small>
          <h1>프로젝트별 문제 해결 기록</h1>
        </header>
        <div className="records">
          <nav className="project-switch" aria-label="프로젝트별 기록">
            {Object.entries(records).map(([key, group]) => (
              <a key={key} href={'#trouble/' + key} aria-current={key === id ? 'page' : undefined}>
                {group.name}
                <span>{group.items.length}</span>
              </a>
            ))}
          </nav>
          <div className="logs" key={id}>
            <div className="log-heading">
              <h2>{record.name}</h2>
              <a href={'#' + id}>프로젝트 상세 →</a>
            </div>
            {record.items.map((item) => (
              <details key={item.title}>
                <summary>
                  <span className="kind">{item.category}</span>
                  <span>
                    <b>{item.title}</b>
                    <span className="abstract">{item.summary}</span>
                  </span>
                </summary>
                <Definitions items={item.steps} />
              </details>
            ))}
          </div>
        </div>
      </div>
      <PrintRecord />
    </>
  )
}

function Screen({ id, selected }) {
  switch (id) {
    case 'profile':
      return <Profile />
    case 'projects':
      return <ProjectList />
    case 'trouble':
      return <Troubleshooting selected={selected} />
    case 'skills':
      return <Skills />
    case 'career':
      return <Career />
    default:
      return <CaseStudy project={projects.find((project) => project.id === id)} />
  }
}

export default function Portfolio() {
  const [hash, setHash] = useState(window.location.hash)
  const [route, selected] = hash.slice(1).split('/')
  const active = ids.has(route) ? route : 'profile'
  const currentNav = ['aide', 'uwb'].includes(active)
    ? 'ai-voice'
    : printOrder.includes(active)
      ? active
      : 'projects'
  useEffect(() => {
    function update() {
      setHash(window.location.hash)
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    const section = document.getElementById(active)
    document.title = section.querySelector('h1').textContent + ' | 권오현 포트폴리오'
    section.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [active, selected])
  return (
    <>
      <nav aria-label="포트폴리오">
        <div>
          <a className="brand" href="#profile">
            권오현 <span>/ Engineering Portfolio</span>
          </a>
          <div className="menu">
            {navigation.map(([id, label]) => (
              <a key={id} href={'#' + id} aria-current={id === currentNav ? 'page' : undefined}>
                {label}
              </a>
            ))}
          </div>
          <a
            className="pdf"
            href={import.meta.env.BASE_URL + 'korea-circuit/portfolio.pdf'}
            target="_blank"
            rel="noopener noreferrer"
          >
            A4 PDF 보기 ↗
          </a>
        </div>
      </nav>
      <main>
        {Array.from(ids).map((id) => {
          const page = printOrder.indexOf(id) + 1
          return (
            <section
              key={id}
              id={id}
              tabIndex={-1}
              className={(page ? 'sheet' : 'web') + (id === active ? ' active' : '')}
            >
              {page > 0 && id !== 'trouble' && (
                <div className="running">권오현 / SOFTWARE ENGINEERING PORTFOLIO</div>
              )}
              <Screen id={id} selected={selected} />
              {page > 0 && (
                <footer>
                  권오현 · AI / Backend / Data{' '}
                  <span>
                    {String(page).padStart(2, '0')} / {String(printOrder.length).padStart(2, '0')}
                  </span>
                </footer>
              )}
            </section>
          )
        })}
      </main>
    </>
  )
}
