import { avatar } from './avatar.js'
import { pictures, projectPictures } from './pictures.js'
import Lenis from './vendor/lenis.js'

const $ = id => document.getElementById(id)
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const preview = document.documentElement.hasAttribute('data-preview')
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n }

// The footer shows the newest line of data/updates.json, the one file that changes when something new ships.
fetch('data/updates.json').then(r => r.json()).then(([u]) => {
  const [y, m, d] = u.date.split('-').map(Number)
  $('updated').textContent = `Updated ${new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}: ${u.text}`
}).catch(() => {})

// 3D. Each scene loads when it is close, and stops when it is off screen.
const scenes = []
const start = (canvas, make, ready) => {
  const s = { on: false, api: null, t0: 0 }
  scenes.push(s)
  let loading = false
  s.load = () => {
    if (loading) return
    loading = true
    make().then(api => {
      s.api = api; s.t0 = performance.now(); ready?.(api); api.frame(0, 0.016); canvas.dataset.ready = ''
    }).catch(err => { console.warn('3D is off:', err.message); canvas.style.visibility = 'hidden' })
  }
  new IntersectionObserver(([e]) => { s.on = e.isIntersecting; if (s.on) s.load() }, { rootMargin: '200px' }).observe(canvas)
  return s
}

// One computer, one camera. Everything on the page follows the same number: how far you have scrolled.
const face3d = avatar().el.innerHTML.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480"')
const canvas3d = $('scene'), flood = $('flood'), root = document.documentElement
const hero = $('top'), crew = $('team'), path = $('experience'), mess = $('problems'), built = $('projects'), end = $('contact')
const clamp = n => Math.max(0, Math.min(1, n)), ease = t => t * t * (3 - 2 * t), span = (n, a, b) => clamp((n - a) / (b - a))
const mixed = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join()})`
const TOMATO = [207, 74, 44], SCREEN = [20, 60, 50], PAPER = [243, 239, 228], BLUE = [35, 73, 122]
const cards = [...$('path').children], stickers = cards.map(li => li.dataset.stop), bubbles = [...$('talk').children]
const items = [...$('list').children]
let words3d = 'Hi. Ask me how I work.', onScreen = '', picked = 0, top = true

// Where each scene begins, in pixels. Measured once, not on every frame.
let vh = 1, at = {}
const measure = () => { vh = innerHeight; for (const [k, s] of Object.entries({ hero, crew, path, mess, built, end })) at[k] = { y: s.offsetTop, h: s.offsetHeight } }
measure(); addEventListener('resize', measure); new ResizeObserver(measure).observe($('main'))

const paint = (key, what) => { if (desk.api && onScreen !== key) { onScreen = key; desk.api.paint(what) } }
const desk = start(canvas3d, () => import('./desk.js').then(m => m.createDesk(canvas3d, face3d, [...pictures, ...projectPictures])), () => { last = -1 })
const show3d = (n, on, y) => { n.style.opacity = on; n.style.visibility = on ? 'visible' : 'hidden'; n.style.transform = `translateY(${y}px)` }

let last = -1
const STEP = 0.85, OUT = 0.65, LEAVE = -0.5
const stage = () => {
  const y = scrollY
  if (y === last) return
  last = y
  const s = k => (y - at[k].y) / vh // screens scrolled past the start of a scene
  const a = s('hero'), b = s('crew'), c = s('path'), d = s('mess'), p = s('built'), e = s('end')
  let shot, back = TOMATO, inside = 0
  top = a < 0.05
  crew.style.opacity = 1 - span(c, LEAVE - 0.3, LEAVE)
  if (c <= LEAVE) {
    // In through the glass. The conversation is on the screen, then the screen turns to paper for the team.
    const fly = calm ? +(a > 0.5) : span(a, 0, 1)
    inside = span(fly, 0.78, 0.96)
    shot = ['front', fly]
    root.style.setProperty('--out', ease(span(a, 0, 0.55)))
    $('headline').style.visibility = a < 0.6 ? 'visible' : 'hidden'
    show3d($('base'), 1 - span(a, 0, 0.2), 0)
    $('talk').style.visibility = inside === 1 && b < 0.4 ? 'visible' : 'hidden'
    bubbles.forEach((n, i) => { const t = ease(span(a, 0.9 + i * 0.2, 1.1 + i * 0.2)); n.style.opacity = t; n.style.transform = calm ? '' : `translateY(${(1 - t) * 40}px)` })
    flood.style.background = mixed(SCREEN, PAPER, ease(span(b, -0.75, -0.15)))
    if (inside === 1) paint('paper', { mode: 'plain', color: '#f3efe4' })
    else if (a > 0.05) paint('hello', { mode: 'guide', line: words3d })
  } else if (d <= -1) {
    // Out of the glass, round the corner, and along the stickers.
    const t = calm ? 1 : span(c, LEAVE, OUT)
    inside = 1 - span(t, 0.02, 0.2)
    back = BLUE
    const f = (c - OUT) / STEP, i = Math.max(0, Math.min(stickers.length - 2, Math.floor(f)))
    const go = clamp(f - i)
    shot = t < 1 ? ['around', t, stickers[0]] : ['along', stickers[i], stickers[i + 1], calm ? Math.round(go) : ease(span(go, 0.32, 0.86))]
    flood.style.background = mixed(PAPER, PAPER, 0)
    cards.forEach((n, k) => { const g = f - k, o = Math.min(k ? span(g, -0.34, -0.12) : span(t, 0.8, 1), 1 - span(g, 0.3, 0.46)); show3d(n, ease(o), calm ? 0 : g * -70) })
  } else {
    // Back to the front: the screen shows the problem that is open, then the goodbye.
    const t = calm ? 1 : span(d, -1, 0), z = calm ? +(e > -0.5) : span(e, -0.95, -0.05)
    back = z ? PAPER.map((v, i) => v + (TOMATO[i] - v) * z) : BLUE.map((v, i) => v + (PAPER[i] - v) * span(t, 0.1, 0.8))
    shot = z ? ['close', z] : ['park', t, stickers.at(-1)]
    cards.forEach(n => show3d(n, 0, 0))
    const w = calm ? +(p > -0.5) : span(p, -0.95, -0.05)
    show3d($('mess'), ease(span(t, 0.7, 1)) * (1 - span(w, 0, 0.3)), 0)
    show3d($('work'), ease(span(w, 0.3, 0.8)) * (1 - span(z, 0, 0.18)), 0)
    const n = Math.max(0, Math.min(items.length - 1, Math.floor(d / ((at.mess.h / vh - 1.1) / items.length))))
    if (n !== picked || !items[n].classList.contains('now')) { picked = n; items.forEach((li, i) => { li.classList.toggle('now', i === n); li.firstChild.setAttribute('aria-expanded', i === n) }) }
    if (z > 0.35) paint('talk', { mode: 'talk' }); else if (w > 0.4) paint('project0', { mode: 'picture', i: pictures.length }); else paint('problem' + n, { mode: 'picture', i: n })
  }
  if (c > LEAVE) { $('talk').style.visibility = 'hidden'; $('headline').style.visibility = 'hidden' }
  if (d <= -1) { show3d($('mess'), 0, 0); show3d($('work'), 0, 0) }
  if (c <= LEAVE) cards.forEach(n => show3d(n, 0, 0))
  flood.style.opacity = inside; flood.style.visibility = inside ? 'visible' : 'hidden'
  document.body.style.background = mixed(back, back, 0)
  if (desk.api) { desk.api.hidden = inside === 1; desk.api.shot(...shot) }
}
items[0].classList.add('now')

// The wheel glides, so text and camera move as one. Touch and reduced motion keep the browser's own scrolling.
const glide = calm ? null : new Lenis({ lerp: 0.14, wheelMultiplier: 0.95, prevent: n => n.id === 'log' })
const jump = y => {
  if (calm) return scrollTo(0, y)
  root.classList.add('jump')
  setTimeout(() => { glide.scrollTo(y, { immediate: true, force: true }); requestAnimationFrame(() => root.classList.remove('jump')) }, 230)
}
const spot = { top: 0, team: () => at.crew.y, experience: () => at.path.y + OUT * vh * 1.02, problems: () => at.mess.y + vh * 0.05, projects: () => at.built.y + vh * 0.05, contact: () => at.end.y }
document.addEventListener('click', e => {
  const id = e.target.closest?.('a[href^="#"]')?.hash.slice(1)
  if (!id || !(id in spot)) return
  e.preventDefault(); measure(); jump(id === 'top' ? 0 : spot[id]()); history.replaceState(null, '', '#' + id)
})
if (location.hash.slice(1) in spot && location.hash !== '#top') setTimeout(() => { measure(); scrollTo(0, spot[location.hash.slice(1)]()) }, 60)
items.forEach((li, i) => li.firstChild.addEventListener('click', () => {
  const y = at.mess.y + (i + 0.4) * (at.mess.h - vh * 1.1) / items.length
  glide ? glide.scrollTo(y, { duration: 0.7 }) : scrollTo(0, y)
}))

// The menu is a fan of swatches.
const nav = $('nav'), menu = $('menu')
const fan = on => { nav.classList.toggle('on', on); menu.setAttribute('aria-expanded', on) }
menu.addEventListener('click', () => fan(!nav.classList.contains('on')))
$('fan').addEventListener('click', () => fan(false))
addEventListener('pointerdown', e => { if (!nav.contains(e.target)) fan(false) })
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('on')) { fan(false); menu.focus() } })

let prev = performance.now(), slow = 0
const tick = now => {
  const gap = now - prev, dt = Math.min(0.05, gap / 1000)
  prev = now
  const live = scenes.filter(s => s.on && s.api)
  // On a slow device, draw fewer pixels instead of dropping frames.
  slow = live.length && gap < 400 ? slow * 0.95 + (gap > 30 ? 0.05 : 0) : slow
  if (slow > 0.7) { slow = 0; for (const s of live) { const r = s.api.renderer; if (r.getPixelRatio() > 0.8) { r.setPixelRatio(r.getPixelRatio() * 0.75); s.api.size() } } }
  const loud = voice.level()
  if (open) face.talk(loud)
  if (team) team.tick(now)
  glide?.raf(now); stage()
  for (const s of live) if (!s.api.hidden) s.api.frame((now - s.t0) / 1000, dt)
  requestAnimationFrame(tick)
}

// The two copies of the guide's face, on the button and in the chat, look towards the pointer.
const icon = avatar(), face = avatar()
$('launcher').append(icon.el); $('face').replaceWith(face.el)
let open = false
if (!calm) addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return
  for (const f of open ? [face] : [icon]) {
    const b = f.el.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2, far = Math.hypot(x, y) || 1, pull = Math.min(1, far / 160)
    f.look(x / far * 2.2 * pull, y / far * 1.6 * pull)
  }
}, { passive: true })

// The computer turns towards the pointer, and its screen types what you could ask.
if (!calm) {
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { const x = e.clientX / innerWidth * 2 - 1; if (top) root.style.setProperty('--mx', x.toFixed(3)); desk.api?.point(x, e.clientY / innerHeight * 2 - 1) } }, { passive: true })
  const lines = ['Hi. Ask me how I work.', 'What do you automate?', 'How would you start on it?', 'What went wrong once?']
  const pause = ms => new Promise(r => setTimeout(r, ms))
  ;(async () => {
    for (let i = 1; ; i++) {
      await pause(4200)
      if (document.hidden || !top) { i--; continue }
      const line = lines[i % lines.length]
      for (let n = 1; n <= line.length && top; n++) { words3d = line.slice(0, n); onScreen = 'typing'; desk.api?.paint({ mode: 'guide', line: words3d }); await pause(40) }
      words3d = line
    }
  })()
}

// The team graph. Each ball has a real button on top, so it works with a keyboard and a finger too.
const people = await fetch('data/team.json').then(r => r.json()).catch(() => [])
let team = null
if (people.length) {
  const graph = $('graph'), about = $('about-team')
  const place = (b, x, y, r) => { b.style.transform = `translate(${x}px, ${y}px)`; b.style.width = b.style.height = `${r * 2}px`; b.style.margin = `${-r}px 0 0 ${-r}px` }
  const hub = el('button', { type: 'button', className: 'ball hub' }, avatar().el, el('span', { textContent: 'Product' }))
  const buttons = people.map(p => el('button', { type: 'button', className: 'ball' + (['#e5a52b', '#e2938a', '#e8743b'].includes(p.color) ? ' dark' : '') }, el('span', { textContent: p.name })))
  graph.append(hub, ...buttons)
  let shown = -1, tour = !calm, next = performance.now() + 5200
  const show = i => {
    shown = i
    const p = people[i]
    about.style.setProperty('--tint', p.color)
    about.replaceChildren(el('h3', { textContent: p.name }), el('dl', {}, el('dt', { textContent: 'What I hear' }), el('dd', { className: 'hear', textContent: `“${p.hear}”` }), el('dt', { textContent: 'What I say back' }), el('dd', { textContent: p.say })))
    buttons.forEach((b, k) => b.setAttribute('aria-pressed', k === i))
    scene.api?.pick(i); if (!calm) scene.api?.send(i)
  }
  const choose = i => { tour = false; about.setAttribute('aria-live', 'polite'); show(i) }
  const balls = [{ color: '#b53d2f', r: 1.42, place: (x, y, r) => place(hub, x, y, r) }, ...people.map((p, i) => ({ ...p, place: (x, y, r) => place(buttons[i], x, y, r) }))]
  const scene = start($('balls'), () => import('./team.js').then(m => m.createTeam($('balls'), balls, { still: calm })), api => api.pick(shown))
  show(0)
  // Made ready while the visitor is still on the first screen, so scrolling to it doesn't stutter.
  const early = setInterval(() => { if (desk.api) { clearInterval(early); (self.requestIdleCallback || setTimeout)(scene.load) } }, 300)
  ;[hub, ...buttons].forEach((b, i) => {
    let from = null, last = null
    const at = e => { const r = graph.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
    b.addEventListener('pointerdown', e => { if (e.button) return; from = at(e); last = { p: from, t: e.timeStamp, vx: 0, vy: 0, far: false }; b.setPointerCapture(e.pointerId) })
    b.addEventListener('pointermove', e => {
      if (!from) return
      const p = at(e), dt = Math.max(8, e.timeStamp - last.t) / 1000
      if (!last.far && Math.hypot(p[0] - from[0], p[1] - from[1]) < 6) return
      last = { p, t: e.timeStamp, vx: (p[0] - last.p[0]) / dt, vy: (p[1] - last.p[1]) / dt, far: true }
      scene.api?.hold(i, ...p)
    })
    const release = e => {
      if (!from) return
      const moved = last.far, rested = e.timeStamp - last.t > 60 || e.type === 'pointercancel'
      from = null
      if (moved) scene.api?.drop(i, rested ? 0 : last.vx, rested ? 0 : last.vy)
      b.dataset.moved = moved ? '1' : ''
    }
    b.addEventListener('pointerup', release); b.addEventListener('pointercancel', release)
    b.addEventListener('click', () => {
      if (b.dataset.moved) { b.dataset.moved = ''; return }
      if (i) choose(i - 1)
      else if (!calm) people.forEach((_, k) => setTimeout(() => scene.api?.send(k), k * 130))
    })
  })
  graph.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { const r = graph.getBoundingClientRect(); scene.api?.pointer(e.clientX - r.left, e.clientY - r.top) } })
  graph.addEventListener('pointerleave', () => scene.api?.pointer(null))
  // Until someone takes over, the graph introduces one team at a time.
  team = { tick(now) { if (!tour || !scene.on || !scene.api) { next = Math.max(next, now + 3000); return } if (now > next) { next = now + 6200; show((shown + 1) % people.length) } } }
}

// Voice: a recorded clip, clips from the server, or the browser's own voice, in that order.
const voice = (() => {
  let ctx, analyser, data, audio, on = true, run = 0, fake = 0
  const done = () => { fake = 0; $('status').textContent = on ? 'Answers aloud and in text' : 'Answers in text' }
  const stop = () => { run++; try { audio?.stop() } catch { /* already over */ } audio = null; self.speechSynthesis?.cancel(); done() }
  const unlock = () => {
    if (ctx) return ctx.resume()
    try {
      ctx = new AudioContext(); analyser = ctx.createAnalyser(); analyser.fftSize = 1024
      data = new Uint8Array(analyser.fftSize); analyser.connect(ctx.destination)
    } catch { ctx = null }
  }
  // Played through the audio context, which the visitor's click has already unlocked (phones insist on that).
  const clip = async (sound, id) => {
    if (!ctx) throw new Error('no audio')
    const r = await sound
    if (!r?.ok) throw new Error('no clip')
    const buffer = await ctx.decodeAudioData(await r.arrayBuffer())
    if (id !== run) return
    await new Promise(ok => {
      audio = ctx.createBufferSource()
      audio.buffer = buffer; audio.connect(analyser); audio.onended = ok; audio.start()
    })
  }
  const own = (text, id) => new Promise((ok, no) => {
    if (!self.speechSynthesis) return no(new Error('no voice'))
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'
    u.onstart = () => { if (id === run) fake = 1 }
    u.onend = ok; u.onerror = no
    speechSynthesis.speak(u)
  })
  return {
    unlock, stop,
    get on() { return on },
    toggle() { on = !on; stop(); return on },
    async say(text, urls) {
      stop()
      if (!on) return
      const id = run
      $('status').textContent = 'Speaking'
      let spoken = 0
      // All parts are fetched at once, so there is no silence between sentences.
      const sounds = urls.map(u => fetch(u).catch(() => null))
      try { for (const s of sounds) { await clip(s, id); if (id !== run) return; spoken++ } if (!urls.length) await own(text, id) }
      catch { if (id === run && !spoken) await own(text, id).catch(() => {}) }
      if (id === run) done()
    },
    level() {
      if (fake) { const t = performance.now() / 1000; return Math.max(0, 0.42 + 0.3 * Math.sin(t * 17) + 0.28 * Math.sin(t * 10.3)) }
      if (!audio || !analyser) return 0
      analyser.getByteTimeDomainData(data)
      let sum = 0
      for (const v of data) sum += (v - 128) ** 2
      return Math.min(1, Math.max(0, Math.sqrt(sum / data.length) / 26 - 0.06))
    },
  }
})()
requestAnimationFrame(tick)

// Questions. Prepared answers cost nothing, so they come first; the rest go to the server.
const answers = await fetch('data/answers.json').then(r => r.json()).catch(() => [])
const words = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).map(w => w.replace(/(ing|ed|s)$/, '')).filter(w => w.length > 1)
const COMMON = new Set(words('so ok please actually really just the is are was were do does did a an of to in on at for and or what which when where why how can could would has have had he she they their his her him them kartik jain you your me my i it this that with from about tell be'))
const index = answers.map(a => ({ a, set: new Set(words(a.keys + ' ' + a.q)) }))
const closest = q => {
  const asked = words(q).filter(w => !COMMON.has(w))
  if (!asked.length) return /\bwho\b/i.test(q) ? answers[0] : null
  let best = null, top = 0
  for (const { a, set } of index) {
    const score = asked.reduce((n, w) => n + (set.has(w) ? 1 / index.filter(i => i.set.has(w)).length : 0), 0)
    if (score > top) { top = score; best = a }
  }
  return top >= 0.3 ? best : null
}

// Guard rails: private, confidential and unrelated questions get a fixed, polite answer. The server checks again.
const guard = await fetch('data/guard.json').then(r => r.json()).catch(() => ({ rules: [], unknown: { a: 'Kartik can answer that: kartikjain996@gmail.com.', next: [] } }))
const blocked = q => guard.rules.find(r => new RegExp(r.test, 'i').test(q))

const log = $('log')
const down = () => { log.scrollTop = log.scrollHeight }
const add = (text, cls, note) => {
  const p = el('p', { className: cls || '' }, text)
  if (note) p.append(el('small', { textContent: note }))
  log.append(p); down()
  return p
}
const suggest = ids => {
  log.querySelectorAll('.next').forEach(n => n.remove())
  const list = (ids || []).map(id => answers.find(a => a.id === id)).filter(Boolean)
  if (list.length) log.append(el('div', { className: 'next' }, ...list.map(a => el('button', { type: 'button', textContent: a.q, onclick: () => ask(a.q, a) }))))
  down()
}

let busy = false
const asked = []
async function ask(q, ready) {
  q = q.trim()
  if (!q || busy) return
  busy = true
  voice.unlock(); voice.stop(); suggest()
  add(q, 'you')
  // A conversation needs a memory: the last two questions go along with this one.
  const before = asked.slice(-2); asked.push(q)
  const wait = add('Thinking', 'wait')
  const from = (a, note) => ({ text: a.a, urls: [`assets/voice/${a.id}.mp3`], next: a.next, note })
  const no = !ready && blocked(q)
  let out = ready ? from(ready) : no ? from(no) : null
  if (!out && !preview) {
    try {
      const r = await fetch('/api/ask', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question: q, before }), signal: AbortSignal.timeout(20000) })
      if (r.ok) { const d = await r.json(); if (d.answer) out = { text: d.answer, urls: d.clip ? [`assets/voice/${d.clip}.mp3`] : (d.speech || []).map(s => '/api/speak?' + new URLSearchParams(s)), next: d.next } }
    } catch { /* fall through to the prepared answers */ }
  }
  if (!out) { const a = closest(q); out = a ? from(a, 'Closest answer I have') : from({ id: 'unknown', ...guard.unknown }) }
  wait.remove()
  add(out.text, '', out.note)
  log.append(el('button', { type: 'button', className: 'again', textContent: 'Play again', onclick: () => { if (!voice.on) flip(); voice.unlock(); voice.say(out.text, out.urls) } }))
  suggest(out.next)
  busy = false
  voice.say(out.text, out.urls)
}

$('form').addEventListener('submit', e => {
  e.preventDefault()
  const q = $('question').value
  if (busy || !q.trim()) return
  $('question').value = ''
  ask(q, answers.find(a => a.q.toLowerCase() === q.trim().toLowerCase()))
})
const flip = () => $('voice').setAttribute('aria-pressed', voice.toggle())
$('voice').addEventListener('click', flip)

// Opening and closing the chat.
const show = on => {
  open = on
  $('panel').hidden = !on
  $('guide').classList.toggle('on', on)
  $('launcher').setAttribute('aria-expanded', on)
  if (!on) { voice.stop(); $('launcher').focus({ preventScroll: true }); return }
  $('hint').classList.remove('show')
  if (!log.children.length) {
    add('Hey. I’m the AI version of Kartik, talking from his own notes. Ask me the way you’d ask him over coffee.')
    suggest(['problems', 'start', 'team', 'automate'])
  }
  // On a phone the keyboard would cover the answers, so wait for a tap.
  if (matchMedia('(hover: hover)').matches) $('question').focus({ preventScroll: true })
}
$('launcher').addEventListener('click', () => show(true))
$('close').addEventListener('click', () => show(false))
document.querySelectorAll('[data-ask]').forEach(b => b.addEventListener('click', () => show(true)))
addEventListener('keydown', e => { if (e.key === 'Escape' && open) show(false) })

// The line beside the face fits the part of the page being read. It shows itself once, for people without a mouse.
const HINTS = { problems: 'Is yours one of these? Tell me', team: 'Want to know how I say no? Ask', experience: 'Ask what went wrong once' }
const reading = new IntersectionObserver(list => { for (const e of list) if (e.isIntersecting) $('hint').textContent = HINTS[e.target.id] || 'Ask me like you would in person' }, { rootMargin: '-50% 0% -50% 0%' })
document.querySelectorAll('main > section[id]').forEach(s => reading.observe(s))
setTimeout(() => { if (!open && !top) { $('hint').classList.add('show'); setTimeout(() => $('hint').classList.remove('show'), 6000) } }, 5000)
document.documentElement.dataset.guide = ''
