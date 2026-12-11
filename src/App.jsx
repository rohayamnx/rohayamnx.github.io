import { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import {
  PROFILE, PROJECTS, LAYERS, CATS, CAREER, DELTAS, SCALE, EDUCATION, CERTS, ROLES, STAGES, roleOf,
} from './data'
import Scene from './Scene'
import './App.css'

const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const now = new Date()
const monthsBetween = (a, b) => (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth()
const YEARS = Math.floor(monthsBetween(PROFILE.careerStart, now) / 12)
const fmtDur = (m) => {
  const y = Math.floor(m / 12), r = m % 12
  return `${y ? y + 'y ' : ''}${r}m`
}

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })

/* ---------------- icons ---------------- */
const I = {
  search: <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>,
  sun: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" /></svg>,
  moon: <svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" /></svg>,
  chev: <svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>,
  check: <svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10" /></svg>,
  play: <svg viewBox="0 0 24 24"><path d="M7 5v14l12-7Z" fill="currentColor" stroke="none" /></svg>,
  pause: <svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM14 5h4v14h-4z" fill="currentColor" stroke="none" /></svg>,
  prev: <svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6" /></svg>,
  reset: <svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5" /></svg>,
  next: <svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>,
  mail: <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>,
  phone: <svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>,
  github: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>,
  copy: <svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="1" /><path d="M16 8V4H4v12h4" /></svg>,
}

/* ---------------- header ---------------- */
function Header({ theme, setTheme, openPalette }) {
  return (
    <header className="top">
      <a className="brand" href="#top" aria-label="Rohaya Mohd Noor, home">
        <span className="logo" aria-hidden="true">RN</span>
        <span>
          <b>{PROFILE.name.toUpperCase()}</b>
          <small>{PROFILE.title}</small>
        </span>
      </a>
      <button className="search" onClick={openPalette}>
        {I.search}<span>Search projects, skills…</span><kbd>Ctrl K</kbd>
      </button>
      <nav className="nav" aria-label="Sections">
        <a href="#explorer">Projects</a><a href="#career">Career</a><a href="#impact">Impact</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
      </nav>
      <div className="status"><i />OPEN TO OFFERS<small>{PROFILE.availability}</small></div>
      <div className="themes" role="group" aria-label="Theme">
        <button className={theme === 'light' ? 'on' : ''} onClick={() => setTheme('light')} aria-label="Light theme">{I.sun}</button>
        <button className={theme === 'dark' ? 'on' : ''} onClick={() => setTheme('dark')} aria-label="Dark theme">{I.moon}</button>
      </div>
    </header>
  )
}

/* ---------------- hero ---------------- */
function Hero() {
  const stats = [
    { v: `${YEARS}+`, l: 'Years building' },
    { v: PROJECTS.length, l: 'Systems shown below' },
    { v: '−80%', l: 'Deployment time' },
    { v: '2', l: 'Teams led' },
  ]
  return (
    <section className="hero" id="top">
      <div className="hero-id">
        <p className="eyebrow">{PROFILE.title} · {PROFILE.location.replace(', Malaysia', '')}</p>
        <h1>{PROFILE.name}</h1>
        <p className="role">{PROFILE.tagline}</p>
        <p className="sum">{PROFILE.summary}</p>
        <div className="cta">
          <a className="btn primary" href="#contact">Contact me</a>
          <a className="btn" href="#career">View career</a>
        </div>
      </div>
      <dl className="hero-stats">
        {stats.map((s) => (
          <div key={s.l}><dt>{s.l}</dt><dd>{s.v}</dd></div>
        ))}
      </dl>
    </section>
  )
}

/* ---------------- sidebar ---------------- */
function Sidebar({ cat, setCat, pid, selectProject, layer, setLayer, stepState, jumpStep }) {
  const list = PROJECTS.filter((p) => cat === 'ALL' || p.cat === cat)
  return (
    <aside className="panel side" aria-label="Projects">
      <h2 className="ptitle">PROJECTS</h2>
      <div className="tabs" role="tablist">
        {CATS.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>
            {c === 'ALL' ? `All ${PROJECTS.length}` : c === 'DEVOPS' ? 'DevOps' : c === 'ERP' ? 'ERP' : c[0] + c.slice(1).toLowerCase()}
          </button>
        ))}
      </div>
      {layer && (
        <button className="filter" onClick={() => setLayer(null)}>
          Using {LAYERS.find((l) => l.n === layer).name} <span aria-hidden="true">×</span><span className="sr">Clear filter</span>
        </button>
      )}
      <ul className="plist">
        {list.map((p) => {
          const sel = p.id === pid
          const dim = layer && !p.layers.includes(layer)
          return (
            <li key={p.id} className={(sel ? 'sel ' : '') + (dim ? 'dim' : '')}>
              <button className="pitem" onClick={() => selectProject(p.id)} aria-expanded={sel}>
                <span className="pt"><b>{p.name}</b><small>{p.sub}</small></span>
              </button>
              {sel && (
                <ol className="steps">
                  {p.steps.map((s, si) => {
                    const st = stepState(si)
                    return (
                      <li key={si} className={st}>
                        <button onClick={() => jumpStep(si)}>
                          <span className="sb">{st === 'done' ? I.check : si + 1}</span>
                          <span className="pt"><b>{s.title}</b><small>{s.sub}</small></span>
                        </button>
                      </li>
                    )
                  })}
                </ol>
              )}
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

/* ---------------- story (centre panel) ---------------- */
const dotOf = (stage, id) => ROLES[roleOf(stage, id)].c

function Story({ project, stage, flat, idx, lastOf, onActor }) {
  const m = flat[idx]
  const curStep = m ? m.step : -1
  const item = (si, k) => stage.screen.items?.[si]?.[k] ?? project.steps[si].title + (k === 1 ? '…' : '')
  const s = m ? project.steps[m.step] : null
  const name = (id) => project.actors.find((a) => a.id === id).name
  return (
    <div className="story">
      <div className="screenrow">
        <div className="lbl"><span>{stage.screen.who}</span><span>{m ? `Step ${m.step + 1} of ${project.steps.length}` : 'Ready'}</span></div>
        <div className="screen">
          <div className="browser" aria-hidden="true">
            <div className="bb"><i /><i /><i /><span>{stage.screen.url}</span></div>
            <div className="bd">
              <b>{stage.screen.title}</b>
              <ul>
                {project.steps.map((st, si) => {
                  const state = si < curStep || (si === curStep && idx === lastOf[si]) ? 'd' : si === curStep ? 'a' : 'n'
                  return <li key={si} className={state} title={st.title}><i>{state === 'd' && I.check}</i>{item(si, state === 'd' ? 0 : state === 'a' ? 1 : 2)}</li>
                })}
              </ul>
            </div>
          </div>
          <div className="cap" aria-live="polite">
            {m ? (
              <>
                <b>{s.head || s.title}</b>
                <p>{s.desc}</p>
                <p className="who">
                  <span className="rd" style={{ background: dotOf(stage, m.f) }} />{name(m.f)}
                  <span className="arr">→</span>
                  <span className="rd" style={{ background: dotOf(stage, m.t) }} />{name(m.t)}
                </p>
              </>
            ) : (
              <>
                <b>{project.name}</b>
                <p>{project.summary}</p>
                <p className="who muted">Press play, or tap a step on the left.</p>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="lbl stagelbl"><span>{stage.track || 'Where the data is'}</span><span>Behind the scenes</span></div>
      <div className="stage">
        <Scene project={project} stage={stage} flat={flat} idx={idx} onPick={onActor} />
      </div>
      <span className="sr">{m ? `${name(m.f)} to ${name(m.t)}: ${m.label}` : ''}</span>
    </div>
  )
}

function Systems({ project, stage, flat }) {
  const zones = Object.entries(stage.zones)
  return (
    <div className="systems">
      {zones.map(([k, [label, role]]) => (
        <section key={k} className="zcard" style={{ '--c': ROLES[role].c }}>
          <h4>{label}</h4>
          {project.actors.filter((a) => stage.at[a.id][1] === k).map((a) => {
            const out = flat.filter((m) => m.f === a.id)
            return (
              <div key={a.id} className="sys">
                <b>{a.name}</b><small>{a.sub}</small>
                <ul>{out.map((m, i) => <li key={i}><span>{m.label}</span> → {project.actors.find((x) => x.id === m.t).name}</li>)}</ul>
              </div>
            )
          })}
        </section>
      ))}
    </div>
  )
}

/* ---------------- details ---------------- */
function Details({ project, stage, flat, idx, panel, setPanel }) {
  const m = flat[idx]
  const over = panel === 'overview' || !m
  const s = m ? project.steps[m.step] : null
  const name = (id) => project.actors.find((a) => a.id === id).name
  return (
    <aside className="panel det" aria-live="polite">
      <div className="dhead">
        <h2 className="ptitle">{over ? 'ABOUT' : 'STEP DETAILS'}</h2>
        {m && (
          <button className="ghost" onClick={() => setPanel(over ? 'step' : 'overview')}>
            {over ? 'STEP ›' : '‹ OVERVIEW'}
          </button>
        )}
      </div>
      {over ? (
        <div className="dbody">
          <p className="kick">{project.org.toUpperCase()} · {project.period.toUpperCase()}</p>
          <h3 className="big">{project.name}</h3>
          <p className="lead">{project.role}</p>
          <p className="txt">{project.summary}</p>
          <div className="impact"><b>{project.impact.value}</b><span>{project.impact.label}</span></div>
          <div className="chips">{project.stack.map((t) => <span key={t}>{t}</span>)}</div>
          <p className="layers">SKILLS · {project.layers.slice().sort((a, b) => b - a).map((l) => LAYERS.find((x) => x.n === l).name).join(' · ')}</p>
        </div>
      ) : (
        <div className="dbody">
          <p className="kick">STEP {m.step + 1} OF {project.steps.length}</p>
          <h3 className="big">{s.title}</h3>
          <p className="lead">{s.sub}</p>
          <p className="txt">{s.desc}</p>
          {flat.map((x, i) => (x.step === m.step && i <= idx) && (
            <div key={i} className={'pcard' + (i === idx ? ' on' : '')} style={{ '--c': dotOf(stage, x.f) }}>
              <div>{name(x.f)} → {name(x.t)}</div>
              <code>{x.label}</code>
              <small>{x.info}</small>
            </div>
          ))}
          <dl className="kv">
            <div><dt>My role</dt><dd>{project.role}</dd></div>
            {project.kv.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      )}
    </aside>
  )
}

/* ---------------- what happens ---------------- */
function Controls({ flat, idx, setIdx, playing, setPlaying, project, lastOf, jumpStep }) {
  const curStep = flat[idx]?.step ?? -1
  return (
    <div className="ctrls">
      <button className="cb sq" aria-label="Previous" onClick={() => { setPlaying(false); setIdx((i) => Math.max(-1, i - 1)) }}>{I.prev}</button>
      <button className="cb sq primary" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)}>{playing ? I.pause : I.play}</button>
      <button className="cb sq" aria-label="Next" onClick={() => { setPlaying(false); setIdx((i) => Math.min(flat.length - 1, i + 1)) }}>{I.next}</button>
      <div className="prog" role="group" aria-label="Jump to step">
        {project.steps.map((st, si) => (
          <button key={si} title={st.title} aria-label={`Step ${si + 1}: ${st.title}`}
            className={lastOf[si] <= idx ? 'd' : si === curStep ? 'a' : ''} onClick={() => jumpStep(si)} />
        ))}
      </div>
      <small className="hint">{playing ? 'Auto-play' : 'Paused'} · tap any station for details</small>
    </div>
  )
}

function Flow({ project, stage, flat, idx, setIdx, setPlaying }) {
  const sc = useRef(null)
  useEffect(() => {
    const el = sc.current
    if (!el) return
    const row = el.querySelector('tr.cur')
    if (row) {
      const top = row.offsetTop
      if (top > el.scrollTop + el.clientHeight - 40 || top < el.scrollTop + 30) el.scrollTo({ top: top - 80 })
    } else el.scrollTo({ top: 0 })
  }, [idx])
  const used = [...new Set(project.actors.map((a) => roleOf(stage, a.id)))]
  const lab = (r) => stage.legend?.[r] || ROLES[r].label
  const name = (id) => project.actors.find((a) => a.id === id).name
  return (
    <section className="panel flow" aria-label="What happens, step by step">
      <div className="fhead">
        <h2 className="ptitle">WHAT HAPPENS, STEP BY STEP</h2>
        <ul className="legend">
          {used.map((r) => <li key={r} style={{ '--c': ROLES[r].c }}>{lab(r)}</li>)}
          <li className="note">Illustrative flow</li>
        </ul>
      </div>
      <div className="tscroll" ref={sc}>
        <table className="ftable stack">
          <thead><tr><th>NO.</th><th>WHO</th><th>WHAT HAPPENS</th><th>STEP</th><th>DETAIL</th></tr></thead>
          <tbody>
            {flat.slice(0, idx + 1).map((m, i) => (
              <tr key={i} className={i === idx ? 'cur' : ''} onClick={() => { setPlaying(false); setIdx(i) }}>
                <td data-l="No." className="muted code">{String(i + 1).padStart(2, '0')}</td>
                <td data-l="Who"><span className="rd" style={{ background: dotOf(stage, m.f) }} />{name(m.f)} → {name(m.t)}</td>
                <td data-l="What happens">{i === idx ? <b>{m.info}</b> : m.info}</td>
                <td data-l="Step" className="muted">{project.steps[m.step].title}</td>
                <td data-l="Detail" className="muted code">{m.label}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {idx < 0 && <p className="empty">Press PLAY to watch <b>{project.name}</b> step by step, or tap any step on the left.</p>}
      </div>
    </section>
  )
}

/* ---------------- sections ---------------- */
function SectionHead({ id, title, note }) {
  return (
    <div className="sh">
      <h2 id={id + '-h'}>{title}</h2>
      <p className="shnote">{note}</p>
    </div>
  )
}

function Career() {
  const [open, setOpen] = useState(0)
  const spans = CAREER.map((c) => c.from ? monthsBetween(new Date(...c.from), c.to ? new Date(...c.to) : now) + 1 : 0)
  const max = Math.max(...spans)
  return (
    <section className="band" id="career" aria-labelledby="career-h">
      <SectionHead id="career" title="CAREER" note={`${CAREER.length} roles · ${YEARS}+ years`} />
      <ol className="trace">
        {CAREER.map((c, i) => (
          <li key={c.org + c.period} className={open === i ? 'open' : ''}>
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
              <span className="hop">{i + 1}</span>
              <span className="host"><b>{c.org}</b><small>{c.role}</small></span>
              <span className="period">{c.period}</span>
              <span className={'lat' + (spans[i] ? '' : ' none')}>{spans[i] > 0 && <i style={{ width: (spans[i] / max) * 100 + '%' }} />}</span>
              <span className="ms">{spans[i] ? fmtDur(spans[i]) : '—'}</span>
              <span className={'chev' + (open === i ? ' down' : '')}>{I.chev}</span>
            </button>
            {open === i && <ul className="bul">{c.points.map((p) => <li key={p}>{p}</li>)}</ul>}
          </li>
        ))}
      </ol>
    </section>
  )
}

function Impact() {
  return (
    <section className="band alt" id="impact" aria-labelledby="impact-h">
      <SectionHead id="impact" title="IMPACT" note="What changed after each system shipped" />
      <div className="impact-grid">
        <div className="deltas">
          <h3 className="sub">WHAT IMPROVED</h3>
          {DELTAS.map((d) => (
            <div className="delta" key={d.label}>
              <div className="dl"><b>{d.label}</b><small>{d.note}</small></div>
              <div className="bar"><i className={d.sign === '+' ? 'up' : 'down'} style={{ width: d.v + '%' }} /></div>
              <span className="dv">{d.sign}{d.v}%</span>
            </div>
          ))}
        </div>
        <div className="scale">
          <h3 className="sub">SCALE</h3>
          <dl>
            {SCALE.map((s) => <div key={s.label}><dd>{s.v}</dd><dt>{s.label}</dt></div>)}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Skills({ layer, setLayer }) {
  return (
    <section className="band" id="skills" aria-labelledby="skills-h">
      <SectionHead id="skills" title="SKILLS" note="Tap a group to highlight the projects that use it" />
      <ul className="skills">
        {LAYERS.map((l) => {
          const count = PROJECTS.filter((p) => p.layers.includes(l.n)).length
          return (
            <li key={l.n} className={layer === l.n ? 'on' : ''}>
              <button onClick={() => { setLayer(layer === l.n ? null : l.n); if (layer !== l.n) go('explorer') }} aria-pressed={layer === l.n}>
                <span className="lname"><b>{l.name}</b><small>{count} project{count === 1 ? '' : 's'}</small></span>
                <span className="litems">{l.items.map((t) => <span key={t}>{t}</span>)}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Education() {
  const Card = ({ x }) => (
    <li><span className="yr">{x.year}</span><b>{x.title}</b><small>{x.where}</small></li>
  )
  return (
    <section className="band alt" id="education" aria-labelledby="education-h">
      <SectionHead id="education" title="EDUCATION & CERTIFICATES" note="UiTM · Alibaba Cloud" />
      <div className="edu">
        <div><h3 className="sub">EDUCATION</h3><ul className="cards">{EDUCATION.map((x) => <Card key={x.title} x={x} />)}</ul></div>
        <div><h3 className="sub">COURSES & CERTIFICATIONS</h3><ul className="cards">{CERTS.map((x) => <Card key={x.title} x={x} />)}</ul></div>
      </div>
    </section>
  )
}

function Contact({ copy }) {
  return (
    <section className="band contact" id="contact" aria-labelledby="contact-h">
      <SectionHead id="contact" title="GET IN TOUCH" note={`Open to offers · ${PROFILE.availability}`} />
      <div className="cgrid">
        <div className="hs">
          <p>Looking for someone to build or rescue an ERP, connect a system to LHDN e-Invoice, AutoCount or a bank, or put deployments on autopilot? Let’s talk.</p>
          <div className="cta">
            <a className="btn primary" href={`mailto:${PROFILE.email}`}>{I.mail}Email me</a>
            <a className="btn" href={`tel:${PROFILE.phoneHref}`}>{I.phone}Call</a>
          </div>
        </div>
        <dl className="conn">
          <div><dt>EMAIL</dt><dd><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <button className="mini" onClick={() => copy(PROFILE.email, 'Email copied')}>{I.copy}Copy</button></dd></div>
          <div><dt>PHONE</dt><dd><a href={`tel:${PROFILE.phoneHref}`}>{PROFILE.phone}</a>
            <button className="mini" onClick={() => copy(PROFILE.phone, 'Phone copied')}>{I.copy}Copy</button></dd></div>
          <div><dt>LOCATION</dt><dd>{PROFILE.location}</dd></div>
          <div><dt>LANGUAGES</dt><dd>{PROFILE.languages}</dd></div>
          <div><dt>AVAILABILITY</dt><dd>{PROFILE.availability} · Malaysian</dd></div>
        </dl>
      </div>
    </section>
  )
}

/* ---------------- command palette ---------------- */
function Palette({ items, onClose }) {
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const list = items.filter((it) => (it.label + ' ' + it.hint + ' ' + it.group).toLowerCase().includes(q.toLowerCase())).slice(0, 12)
  const run = (it) => { onClose(); it.run() }
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI((x) => Math.min(list.length - 1, x + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setI((x) => Math.max(0, x - 1)) }
    else if (e.key === 'Enter' && list[i]) run(list[i])
    else if (e.key === 'Escape') onClose()
  }
  return (
    <div className="scrim" onMouseDown={onClose}>
      <div className="pal" role="dialog" aria-label="Search" onMouseDown={(e) => e.stopPropagation()}>
        <div className="pin">{I.search}
          <input autoFocus value={q} placeholder="Search projects, sections, skills…" onChange={(e) => { setQ(e.target.value); setI(0) }} onKeyDown={onKey} />
          <kbd>ESC</kbd>
        </div>
        <ul>
          {list.map((it, k) => (
            <li key={it.group + it.label}>
              <button className={k === i ? 'on' : ''} onMouseEnter={() => setI(k)} onClick={() => run(it)}>
                <span className="pg">{it.group}</span><b>{it.label}</b><small>{it.hint}</small>
              </button>
            </li>
          ))}
          {!list.length && <li className="none">No match for “{q}”</li>}
        </ul>
      </div>
    </div>
  )
}

/* ---------------- app ---------------- */
export default function App() {
  const [theme, setTheme] = useState(() => {
    try { const t = localStorage.getItem('rmn-theme'); if (t) return t } catch { /* ignore */ }
    const d = document.documentElement.dataset.theme
    if (d === 'dark' || d === 'light') return d
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('rmn-theme', theme) } catch { /* ignore */ }
  }, [theme])

  // ?p=<project id> opens a project directly, so a story can be shared as a link
  const [pid, setPid] = useState(() => {
    const q = new URLSearchParams(location.search).get('p')
    return PROJECTS.some((p) => p.id === q) ? q : 'einvoice'
  })
  const [cat, setCat] = useState('ALL')
  const [layer, setLayer] = useState(null)
  const [idx, setIdx] = useState(-1)
  const [playing, setPlaying] = useState(!reduced)
  const [speed] = useState(1)
  const [view, setView] = useState('story')
  const [panel, setPanel] = useState('step')
  const [pal, setPal] = useState(false)
  const [toast, setToast] = useState('')

  const project = PROJECTS.find((p) => p.id === pid)
  const stage = STAGES[pid]
  const flat = useMemo(() => project.steps.flatMap((s, si) => s.msgs.map((m) => ({ ...m, step: si }))), [project])
  const lastOf = useMemo(() => {
    const r = []
    flat.forEach((m, i) => { r[m.step] = i })
    return r
  }, [flat])

  useEffect(() => {
    if (!playing) return
    const atEnd = idx >= flat.length - 1
    const t = setTimeout(() => {
      if (atEnd) setIdx(-1)
      else { setIdx((i) => i + 1); setPanel('step') }
    }, (atEnd ? 3200 : idx < 0 ? 1600 : 1400) / speed)
    return () => clearTimeout(t)
  }, [playing, idx, flat.length, speed])

  const selectProject = useCallback((id) => {
    setPid(id); setIdx(-1); setPanel('step'); setPlaying(!reduced)
  }, [])
  const jumpStep = (si) => { setPlaying(false); setIdx(lastOf[si]); setPanel('step') }
  const stepState = (si) => {
    const cur = flat[idx]?.step
    if (cur === si) return 'cur'
    return lastOf[si] <= idx ? 'done' : 'todo'
  }

  const say = (t) => { setToast(t); setTimeout(() => setToast(''), 2200) }
  const copy = (text, msg) => {
    navigator.clipboard?.writeText(text).then(() => say(msg), () => say('Copy blocked — select the text instead'))
      ?? say('Copy blocked — select the text instead')
  }

  const items = useMemo(() => [
    ...PROJECTS.map((p) => ({ group: 'PROJECT', label: p.name, hint: p.sub + ' · ' + p.stack.join(' '), run: () => { selectProject(p.id); setCat('ALL'); go('explorer') } })),
    ...[['career', 'Career', 'experience jobs'], ['impact', 'Impact', 'metrics results'], ['skills', 'Skills', 'stack tools'], ['education', 'Education & certificates', 'education certifications uitm alibaba'], ['contact', 'Contact', 'email phone hire']]
      .map(([id, label, hint]) => ({ group: 'SECTION', label, hint, run: () => go(id) })),
    ...LAYERS.map((l) => ({ group: 'SKILLS', label: l.name, hint: l.items.join(' '), run: () => { setLayer(l.n); go('explorer') } })),
    { group: 'ACTION', label: 'Copy email', hint: PROFILE.email, run: () => copy(PROFILE.email, 'Email copied') },
    { group: 'ACTION', label: 'Toggle theme', hint: 'light dark', run: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')) },
    // eslint-disable-next-line react-hooks/exhaustive-deps
  ], [selectProject])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPal((p) => !p); return }
      if (pal || /INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName)) return
      if (e.key === '/') { e.preventDefault(); setPal(true) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pal])

  return (
    <div className="shell">
      <Header theme={theme} setTheme={setTheme} openPalette={() => setPal(true)} />
      <Hero />
      <main className="explorer" id="explorer">
        <Sidebar cat={cat} setCat={setCat} pid={pid} selectProject={selectProject} layer={layer} setLayer={setLayer} stepState={stepState} jumpStep={jumpStep} />
        <section className="panel center" aria-label="Story">
          <div className="ctool">
            <div className="seg" role="tablist">
              <button role="tab" aria-selected={view === 'story'} className={view === 'story' ? 'on' : ''} onClick={() => setView('story')}>Story</button>
              <button role="tab" aria-selected={view === 'sys'} className={view === 'sys' ? 'on' : ''} onClick={() => setView('sys')}>Systems</button>
            </div>
            <p className="cnote"><b>{project.name}</b> · {project.org} · {project.period}</p>
          </div>
          {view === 'sys' ? <Systems project={project} stage={stage} flat={flat} /> : <Story project={project} stage={stage} flat={flat} idx={idx} lastOf={lastOf}
            onActor={(id) => {
              const i = flat.findIndex((m, k) => k > idx && (m.f === id || m.t === id))
              const j = i >= 0 ? i : flat.findIndex((m) => m.f === id || m.t === id)
              if (j >= 0) { setPlaying(false); setIdx(j); setPanel('step') }
            }}
          />}
          <Controls flat={flat} idx={idx} setIdx={(f) => { setIdx(f); setPanel('step') }} playing={playing} setPlaying={setPlaying}
            project={project} lastOf={lastOf} jumpStep={jumpStep} />
        </section>
        <Details project={project} stage={stage} flat={flat} idx={idx} panel={panel} setPanel={setPanel} />
        <Flow project={project} stage={stage} flat={flat} idx={idx} setIdx={(f) => { setIdx(f); setPanel('step') }} setPlaying={setPlaying} />
      </main>
      <Career />
      <Impact />
      <Skills layer={layer} setLayer={setLayer} />
      <Education />
      <Contact copy={copy} />
      <footer className="foot">
        <span>{PROFILE.name} · {PROFILE.title}</span>
        <span>Designed by <a href="https://github.com/rohayamnx" target="_blank" rel="noreferrer">{I.github}rohayamnx</a> · press <kbd>Ctrl K</kbd> to search</span>
      </footer>
      {pal && <Palette items={items} onClose={() => setPal(false)} />}
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  )
}
