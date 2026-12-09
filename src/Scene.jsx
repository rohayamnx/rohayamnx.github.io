import { ROLES } from './data'

// Flat 2D pictures for the story scenes. Each one is drawn around (0, 0),
// roughly 80 wide and 80 tall, and coloured by the actor's role.
const mix = (c, p, w = 'var(--panel)') => `color-mix(in srgb, ${c} ${p}%, ${w})`
const dark = (c) => `color-mix(in srgb, ${c} 72%, #000)`

const ICONS = {
  person: (c) => (
    <g>
      <circle cx="0" cy="-24" r="11" style={{ fill: 'var(--dev)' }} />
      <path d="M-19 34V2c0-11 8-18 19-18s19 7 19 18v32z" style={{ fill: c }} />
      <rect x="-19" y="22" width="38" height="12" style={{ fill: dark(c) }} />
    </g>
  ),
  shop: (c) => (
    <g>
      <g transform="translate(-22 0) scale(.9)">{ICONS.person(c)}</g>
      <rect x="0" y="6" width="44" height="30" rx="3" style={{ fill: c }} />
      <rect x="0" y="6" width="44" height="6" rx="2" style={{ fill: dark(c) }} />
      <rect x="6" y="-16" width="24" height="20" rx="2" style={{ fill: 'var(--dev)' }} />
      <rect x="9" y="-13" width="18" height="10" style={{ fill: mix(c, 35, '#fff') }} />
      <path d="M32 -12h9v18l-1.5-1-1.5 1-1.5-1-1.5 1-1.5-1-1.5 1z" style={{ fill: 'var(--scr)' }} />
    </g>
  ),
  pos: (c) => (
    <g>
      {[-26, 22].map((x, i) => (
        <g key={i} transform={`translate(${x} ${i ? 4 : -6})`}>
          <rect x="-18" y="6" width="36" height="26" rx="3" style={{ fill: c }} />
          <rect x="-18" y="6" width="36" height="5" rx="2" style={{ fill: dark(c) }} />
          <rect x="-11" y="-12" width="20" height="17" rx="2" style={{ fill: 'var(--dev)' }} />
          <rect x="-8" y="-9" width="14" height="8" style={{ fill: mix(c, 35, '#fff') }} />
        </g>
      ))}
    </g>
  ),
  phone: (c) => (
    <g transform="rotate(-8)">
      <rect x="-22" y="-40" width="44" height="76" rx="8" style={{ fill: 'var(--dev)' }} />
      <rect x="-18" y="-32" width="36" height="58" rx="2" style={{ fill: 'var(--scr)' }} />
      <rect x="-13" y="-25" width="18" height="4" rx="2" style={{ fill: 'var(--dev)' }} />
      <rect x="-13" y="-16" width="26" height="8" rx="2" style={{ fill: mix(c, 18) }} />
      <rect x="-13" y="-5" width="26" height="8" rx="2" style={{ fill: mix(c, 18) }} />
      <rect x="-13" y="10" width="26" height="9" rx="4.5" style={{ fill: c }} />
    </g>
  ),
  browser: (c) => (
    <g>
      <rect x="-40" y="-32" width="80" height="62" rx="5" style={{ fill: 'var(--scr)', stroke: 'var(--dev)', strokeWidth: 2.5 }} />
      <path d="M-40 -22h80" style={{ stroke: 'var(--dev)', strokeWidth: 2.5 }} />
      {[-33, -27, -21].map((x) => <circle key={x} cx={x} cy="-27" r="2" style={{ fill: 'var(--dev)' }} />)}
      <rect x="-32" y="-14" width="26" height="36" rx="2" style={{ fill: mix(c, 20) }} />
      <rect x="-2" y="-14" width="34" height="5" rx="2.5" style={{ fill: c }} />
      <rect x="-2" y="-4" width="30" height="4" rx="2" style={{ fill: mix(c, 30) }} />
      <rect x="-2" y="4" width="34" height="4" rx="2" style={{ fill: mix(c, 30) }} />
      <rect x="-2" y="14" width="18" height="8" rx="4" style={{ fill: c }} />
    </g>
  ),
  server: (c) => (
    <g>
      {[-34, -10, 14].map((y, i) => (
        <g key={y}>
          <rect x="-28" y={y} width="56" height="21" rx="4" style={{ fill: i ? dark(c) : c }} />
          <circle cx="-18" cy={y + 10.5} r="3" style={{ fill: mix(c, 30, '#fff') }} />
          <circle cx="-9" cy={y + 10.5} r="3" style={{ fill: i === 0 ? 'var(--rose)' : mix(c, 30, '#fff') }} />
          <rect x="2" y={y + 8.5} width="18" height="4" rx="2" style={{ fill: '#fff', opacity: 0.4 }} />
        </g>
      ))}
    </g>
  ),
  cloud: (c) => (
    <g>
      <path d="M-26 26c-11 0-18-7-18-16s8-16 17-16c2-14 13-22 26-22 12 0 22 8 25 19 12 0 21 8 21 19s-9 16-20 16z" style={{ fill: c }} />
      <rect x="-12" y="-4" width="10" height="9" rx="1.5" fill="#fff" />
      <rect x="4" y="-4" width="10" height="9" rx="1.5" fill="#fff" />
      <path d="M-9 -4v-6M-5 -4v-6M7 -4v-6M11 -4v-6M-7 5v6h16v-6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  ),
  gov: (c) => (
    <g>
      <rect x="-1.5" y="-46" width="3" height="22" style={{ fill: 'var(--dev)' }} />
      <path d="M1.5 -46h16l-4 5 4 5h-16z" style={{ fill: 'var(--rose)' }} />
      <path d="M-42 -12L0 -30l42 18z" style={{ fill: c }} />
      <rect x="-40" y="-12" width="80" height="7" style={{ fill: dark(c) }} />
      {[-34, -18, 10, 26].map((x) => <rect key={x} x={x} y="-3" width="8" height="30" style={{ fill: mix(c, 35, '#fff') }} />)}
      <rect x="-5" y="6" width="10" height="21" rx="5" style={{ fill: dark(c) }} />
      <rect x="-44" y="27" width="88" height="8" style={{ fill: c }} />
    </g>
  ),
  bank: (c) => (
    <g>
      {ICONS.gov(c)}
      <circle cx="0" cy="-18" r="5" fill="#fff" />
    </g>
  ),
  db: (c) => (
    <g>
      <ellipse cx="0" cy="24" rx="30" ry="10" style={{ fill: dark(c) }} />
      <rect x="-30" y="-24" width="60" height="48" style={{ fill: c }} />
      <ellipse cx="0" cy="0" rx="30" ry="10" style={{ fill: dark(c), opacity: 0.55 }} />
      <rect x="-30" y="-24" width="60" height="22" style={{ fill: c }} />
      <ellipse cx="0" cy="-24" rx="30" ry="10" style={{ fill: mix(c, 45, '#fff') }} />
    </g>
  ),
  lock: (c) => (
    <g>
      <path d="M0 -38l32 12v20c0 22-14 36-32 44-18-8-32-22-32-44v-20z" style={{ fill: c }} />
      <circle cx="0" cy="-4" r="8" fill="#fff" />
      <rect x="-3" y="0" width="6" height="16" rx="2" fill="#fff" />
    </g>
  ),
  clock: (c) => (
    <g>
      <circle r="32" style={{ fill: c }} />
      <circle r="24" style={{ fill: 'var(--scr)' }} />
      <path d="M0 -15V0l10 7" style={{ stroke: 'var(--dev)', strokeWidth: 3.5, fill: 'none', strokeLinecap: 'round' }} />
      <path d="M26 -30l8 8-11 2z" style={{ fill: dark(c) }} />
    </g>
  ),
  book: (c) => (
    <g>
      <rect x="-30" y="-36" width="60" height="70" rx="4" style={{ fill: c }} />
      <rect x="-30" y="-36" width="10" height="70" rx="3" style={{ fill: dark(c) }} />
      {[-22, -12, -2].map((y) => <rect key={y} x="-12" y={y} width="34" height="4" rx="2" fill="#fff" opacity=".75" />)}
      <rect x="-12" y="12" width="20" height="10" rx="2" fill="#fff" />
    </g>
  ),
  chart: (c) => (
    <g>
      <rect x="-40" y="-32" width="80" height="62" rx="5" style={{ fill: 'var(--scr)', stroke: 'var(--dev)', strokeWidth: 2.5 }} />
      {[[-28, 12], [-14, 22], [0, 30], [14, 18], [28, 40]].map(([x, h]) => (
        <rect key={x} x={x - 5} y={22 - h} width="10" height={h} rx="1.5" style={{ fill: x === 28 ? c : mix(c, 45) }} />
      ))}
    </g>
  ),
  finger: (c) => (
    <g>
      <rect x="-26" y="-38" width="52" height="74" rx="9" style={{ fill: 'var(--dev)' }} />
      <rect x="-18" y="-30" width="36" height="12" rx="2" style={{ fill: mix(c, 40, '#fff') }} />
      {[6, 11, 16].map((r) => (
        <path key={r} d={`M${-r} 14a${r} ${r} 0 0 1 ${2 * r} 0v${r / 2}`} style={{ fill: 'none', stroke: c, strokeWidth: 3, strokeLinecap: 'round' }} />
      ))}
    </g>
  ),
  payslip: (c) => (
    <g>
      <path d="M-28 -38h40l16 16v58h-56z" style={{ fill: 'var(--scr)', stroke: 'var(--dev)', strokeWidth: 2.5, strokeLinejoin: 'round' }} />
      <path d="M12 -38v16h16" style={{ fill: 'none', stroke: 'var(--dev)', strokeWidth: 2.5 }} />
      {[-18, -8, 2].map((y) => <rect key={y} x="-18" y={y} width={y === 2 ? 20 : 34} height="4" rx="2" style={{ fill: mix(c, 40) }} />)}
      <rect x="-18" y="16" width="30" height="11" rx="3" style={{ fill: c }} />
    </g>
  ),
  laptop: (c) => (
    <g>
      <rect x="-36" y="-34" width="72" height="50" rx="5" style={{ fill: 'var(--dev)' }} />
      <rect x="-31" y="-29" width="62" height="40" rx="2" style={{ fill: 'var(--scr)' }} />
      <rect x="-25" y="-22" width="24" height="4" rx="2" style={{ fill: c }} />
      <rect x="-25" y="-13" width="44" height="4" rx="2" style={{ fill: mix(c, 35) }} />
      <rect x="-25" y="-4" width="34" height="4" rx="2" style={{ fill: mix(c, 35) }} />
      <path d="M-46 18h92l-7 12h-78z" style={{ fill: dark('var(--dev)') }} />
    </g>
  ),
  gear: (c) => (
    <g>
      {[0, 45, 90, 135].map((a) => <rect key={a} x="-7" y="-38" width="14" height="76" rx="3" transform={`rotate(${a})`} style={{ fill: c }} />)}
      <circle r="27" style={{ fill: c }} />
      <circle r="11" style={{ fill: 'var(--scr)' }} />
    </g>
  ),
  box: (c) => (
    <g>
      <rect x="-38" y="-26" width="76" height="52" rx="3" style={{ fill: c }} />
      {[-26, -14, -2, 10, 22].map((x) => <rect key={x} x={x} y="-18" width="5" height="36" rx="2" fill="#fff" opacity=".45" />)}
      <rect x="-38" y="-26" width="76" height="7" style={{ fill: dark(c) }} />
    </g>
  ),
  wheel: (c) => (
    <g>
      <path d="M0 -38l30 14 7 32-20 26h-34l-20-26 7-32z" style={{ fill: c }} />
      <circle r="17" fill="none" stroke="#fff" strokeWidth="3.5" />
      {[0, 51, 103, 154, 206, 257, 309].map((a) => <path key={a} d="M0 -6V-24" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" transform={`rotate(${a})`} />)}
      <circle r="5" fill="#fff" />
    </g>
  ),
  nas: (c) => (
    <g>
      <rect x="-30" y="-36" width="60" height="72" rx="6" style={{ fill: 'var(--dev)' }} />
      {[-26, -10, 6].map((y) => <rect key={y} x="-22" y={y} width="44" height="12" rx="2" style={{ fill: c }} />)}
      <circle cx="16" cy="27" r="3" style={{ fill: 'var(--green)' }} />
    </g>
  ),
  scanner: (c) => (
    <g transform="rotate(-10)">
      <rect x="-20" y="-40" width="40" height="78" rx="8" style={{ fill: 'var(--dev)' }} />
      <rect x="-15" y="-32" width="30" height="34" rx="2" style={{ fill: 'var(--scr)' }} />
      {[-10, -6, -3, 1, 4, 8, 11].map((x, i) => <rect key={x} x={x} y="-27" width={i % 2 ? 1.6 : 2.6} height="22" style={{ fill: 'var(--dev)' }} />)}
      <rect x="-15" y="8" width="30" height="8" rx="4" style={{ fill: c }} />
    </g>
  ),
}

// A zone is a soft hand-drawn blob around the actors that sit in it.
const JIT = [1, 0.94, 1.04, 0.95, 1.03, 0.92, 1.05, 0.97]
function blob(pts, seed) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1])
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2 + 4
  const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys)
  const rx = w / 2 * 1.18 + 66, ry = h / 2 * 1.12 + 70
  const P = JIT.map((_, k) => {
    const ang = (k / 8) * Math.PI * 2 + seed * 0.35
    const j = JIT[(k + seed) % 8]
    return [cx + Math.cos(ang) * rx * j, cy + Math.sin(ang) * ry * j]
  })
  let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`
  for (let i = 0; i < 8; i++) {
    const p0 = P[(i + 7) % 8], p1 = P[i], p2 = P[(i + 1) % 8], p3 = P[(i + 2) % 8]
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  const top = pts.reduce((t, p) => (p[1] < t[1] ? p : t), pts[0])
  return { d, label: [pts.length > 1 ? cx : top[0], Math.min(...ys) - 58] }
}

// Curved link between two actors, always drawn from the lower index to the higher.
function link(a, b, bend) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy)
  const ux = dx / L, uy = dy / L, trim = 52
  const p0 = [a[0] + ux * trim, a[1] + uy * trim], p2 = [b[0] - ux * trim, b[1] - uy * trim]
  const c = [(a[0] + b[0]) / 2 - uy * bend, (a[1] + b[1]) / 2 + ux * bend]
  const mid = [0.25 * p0[0] + 0.5 * c[0] + 0.25 * p2[0], 0.25 * p0[1] + 0.5 * c[1] + 0.25 * p2[1]]
  return { d: `M${p0[0]} ${p0[1]} Q${c[0]} ${c[1]} ${p2[0]} ${p2[1]}`, mid, n: [-uy, ux] }
}

const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Scene({ project, stage, flat, idx, onPick }) {
  const order = project.actors.map((a) => a.id)
  const pos = Object.fromEntries(order.map((id) => [id, [stage.at[id][2], stage.at[id][3]]]))
  const zoneKeys = Object.keys(stage.zones)
  const zones = zoneKeys.map((k, i) => {
    const pts = order.filter((id) => stage.at[id][1] === k).map((id) => pos[id])
    return { k, name: stage.zones[k][0], role: stage.zones[k][1], ...blob(pts, i * 3 + 1) }
  })

  // one link per pair of actors that talk to each other
  const links = {}
  flat.forEach((m, i) => {
    const [x, y] = order.indexOf(m.f) < order.indexOf(m.t) ? [m.f, m.t] : [m.t, m.f]
    const key = x + y
    if (!links[key]) {
      const n = Object.keys(links).length
      links[key] = { key, x, y, ...link(pos[x], pos[y], n % 2 ? -34 : 34), state: 'todo', step: m.step }
    }
    if (i < idx) links[key].state = 'done'
  })
  const cur = flat[idx]
  let curLink = null, rev = false
  if (cur) {
    const fwd = order.indexOf(cur.f) < order.indexOf(cur.t)
    curLink = links[fwd ? cur.f + cur.t : cur.t + cur.f]
    curLink.state = 'cur'
    rev = !fwd
  }
  const active = cur ? [cur.f, cur.t] : []
  // put the label on whichever side of the link is further from every actor
  let pill = null
  if (cur) {
    const cands = [28, -28, 44, -44].map((k) => [curLink.mid[0] + curLink.n[0] * k, curLink.mid[1] + curLink.n[1] * k])
    const room = (p) => Math.min(...Object.values(pos).map((q) => Math.hypot((p[0] - q[0]) * 0.8, p[1] - q[1] - 18)))
    pill = cands.reduce((b, p) => (room(p) > room(b) ? p : b))
  }
  const lw = cur ? cur.label.length * 7.2 + 20 : 0

  return (
    <svg className="scene" viewBox="0 0 720 330" role="img" aria-label={`Illustrated story of ${project.name}`}>
      {zones.map((z) => (
        <path key={z.k} d={z.d} className="zone" style={{ fill: mix(ROLES[z.role].c, 13) }} />
      ))}
      {zones.map((z) => (
        <text key={z.k} className="zl" x={z.label[0]} y={Math.max(12, z.label[1])} textAnchor="middle">{z.name}</text>
      ))}
      {Object.values(links).map((l) => (
        <path key={l.key} d={l.d} className={'link ' + l.state} />
      ))}
      {Object.values(links).filter((l) => l.state !== 'cur').map((l) => (
        <g key={'m' + l.key} className={'mark ' + l.state} transform={`translate(${l.mid[0]} ${l.mid[1]})`}>
          <circle r="10" />
          {l.state === 'done'
            ? <path d="M-4.5 0.5l3 3 6-7" />
            : <text y="3.8" textAnchor="middle">{l.step + 1}</text>}
        </g>
      ))}
      {project.actors.map((a) => {
        const [icon, zone, x, y] = stage.at[a.id]
        const c = ROLES[stage.zones[zone][1]].c
        const on = active.includes(a.id)
        return (
          <g key={a.id} transform={`translate(${x} ${y})`} className={'act' + (on ? ' on' : '')}
            onClick={() => onPick(a.id)}>
            <circle r="50" className="halo" style={{ fill: mix(c, 22) }} />
            {ICONS[icon](c)}
            <text y="56" className="an">{a.name}</text>
            <text y="70" className="as">{a.sub}</text>
          </g>
        )
      })}
      {cur && (
        <g key={'tok' + idx} className="token">
          <g>
            <rect x="-11" y="-14" width="22" height="28" rx="3" />
            <path d="M-6 -7h12M-6 -1h12M-6 5h7" />
            <animateMotion dur={reduced ? '0.01s' : '1.1s'} fill="freeze" path={curLink.d}
              keyPoints={rev ? '1;0' : '0;1'} keyTimes="0;1" calcMode="linear" />
          </g>
        </g>
      )}
      {cur && (
        <g key={'pill' + idx} className="pill" transform={`translate(${Math.min(720 - lw / 2, Math.max(lw / 2, pill[0]))} ${Math.min(318, Math.max(14, pill[1]))})`}>
          <rect x={-lw / 2} y="-11" width={lw} height="22" rx="11" />
          <text y="4" textAnchor="middle">{cur.label}</text>
        </g>
      )}
    </svg>
  )
}
