// The computer on my desk, modelled in code: case, curved screen, keyboard, and the stickers that tell the career.
// The page tells it which shot to show. The camera glides there and drawing stops when nothing moves.
import { THREE, studio, makeRenderer } from './studio.js'

const W = 3.3, H = 3.3, D = 2.9, BASE = 0.32, MID = BASE + H / 2
export const SCREEN = '#143c32'

const rounded = (w, h, r, p = new THREE.Shape()) => {
  const x = -w / 2, y = -h / 2
  p.moveTo(x + r, y); p.lineTo(x + w - r, y); p.quadraticCurveTo(x + w, y, x + w, y + r); p.lineTo(x + w, y + h - r); p.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  p.lineTo(x + r, y + h); p.quadraticCurveTo(x, y + h, x, y + h - r); p.lineTo(x, y + r); p.quadraticCurveTo(x, y, x + r, y)
  return p
}

// Stickers are drawn flat, then given the white cut edge of a real one.
const S = 512
const text = (g, t, x, y, size, color, style = '750') => { g.fillStyle = color; g.font = `${style} ${size}px Fraunces`; g.textAlign = 'center'; g.fillText(t, x, y) }
const art = {
  data(g) {
    g.fillStyle = '#23497a'; g.beginPath(); g.roundRect(56, 72, 400, 368, 44); g.fill()
    ;[[104, 110, '#e5a52b'], [192, 176, '#e2938a'], [280, 132, '#f3efe4'], [368, 224, '#e8743b']].forEach(([x, h, c]) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, 336 - h, 56, h, 10); g.fill() })
    text(g, 'data', 256, 412, 72, '#f3efe4', 'italic 650')
  },
  first(g) {
    g.translate(256, 256); g.rotate(-0.5)
    g.fillStyle = '#e5a52b'; g.fillRect(-168, -48, 270, 96); g.fillStyle = '#c98713'; g.fillRect(-168, 16, 270, 32)
    g.fillStyle = '#e2938a'; g.beginPath(); g.roundRect(-226, -48, 48, 96, 18); g.fill(); g.fillStyle = '#b9b0a0'; g.fillRect(-184, -48, 26, 96)
    g.fillStyle = '#f0d9b0'; g.beginPath(); g.moveTo(102, -48); g.lineTo(212, 0); g.lineTo(102, 48); g.fill()
    g.fillStyle = '#11100e'; g.beginPath(); g.moveTo(176, -16); g.lineTo(212, 0); g.lineTo(176, 16); g.fill()
    text(g, 'draft one', -34, 14, 52, '#11100e', 'italic 650')
  },
  map(g) {
    g.fillStyle = '#1f5a45'; g.beginPath(); g.arc(256, 256, 200, 0, 7); g.fill()
    g.strokeStyle = '#f3efe4'; g.lineWidth = 30; g.lineCap = 'round'; g.beginPath(); g.moveTo(150, 380); g.bezierCurveTo(380, 380, 90, 250, 256, 240); g.bezierCurveTo(400, 230, 320, 150, 330, 140); g.stroke()
    g.strokeStyle = '#1f5a45'; g.lineWidth = 5; g.setLineDash([16, 18]); g.stroke(); g.setLineDash([])
    g.fillStyle = '#b53d2f'; g.beginPath(); g.moveTo(330, 160); g.lineTo(330, 70); g.lineTo(408, 98); g.lineTo(334, 126); g.fill()
    g.fillStyle = '#e5a52b'; g.beginPath(); g.arc(150, 380, 24, 0, 7); g.fill()
  },
  lead(g) {
    g.fillStyle = '#b53d2f'; g.beginPath()
    for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, r = i % 2 ? 180 : 212; g.lineTo(256 + Math.cos(a) * r, 256 + Math.sin(a) * r) }
    g.fill(); g.strokeStyle = '#f3c74f'; g.lineWidth = 6; g.beginPath(); g.arc(256, 256, 156, 0, 7); g.stroke()
    text(g, 'Principal', 256, 268, 60, '#f3efe4'); text(g, '2025', 256, 326, 48, '#f3c74f', 'italic 600')
  },
  run(g) {
    g.fillStyle = '#fbf8f0'; g.beginPath(); g.roundRect(56, 104, 400, 304, 16); g.fill()
    g.fillStyle = '#e8743b'; g.beginPath(); g.roundRect(56, 104, 400, 72, [16, 16, 0, 0]); g.fill()
    text(g, 'keep running', 256, 156, 42, '#fbf8f0', 'italic 650'); text(g, '10K', 256, 346, 176, '#11100e', '850')
    g.fillStyle = '#8b8378'; for (const [x, y] of [[84, 128], [428, 128], [84, 382], [428, 382]]) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill() }
  },
  k(g) { g.fillStyle = '#fbf8f0'; g.beginPath(); g.roundRect(96, 96, 320, 320, 28); g.fill(); text(g, 'K', 252, 344, 260, '#b53d2f', 'italic 800') },
  sun(g) {
    g.fillStyle = '#e5a52b'; g.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2, r = i % 2 ? 150 : 200; g.lineTo(256 + Math.cos(a) * r, 256 + Math.sin(a) * r) } g.fill()
    g.strokeStyle = '#11100e'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.arc(256, 262, 62, 0.35, 2.8); g.stroke()
    g.fillStyle = '#11100e'; for (const x of [222, 290]) { g.beginPath(); g.arc(x, 232, 12, 0, 7); g.fill() }
  },
  note(g) {
    g.fillStyle = '#f3c74f'; g.fillRect(64, 64, 384, 384); g.fillStyle = 'rgba(120,80,0,.10)'; g.fillRect(64, 64, 384, 56)
    ;['Automate it.', 'Hand it over.', 'Move on.'].forEach((t, i) => { g.textAlign = 'left'; g.fillStyle = '#11100e'; g.font = '700 58px Fraunces'; g.fillText(t, 92, 208 + i * 82) })
  },
}
const sticker = (name, cut = 15) => {
  const flat = document.createElement('canvas'); flat.width = flat.height = S
  art[name](flat.getContext('2d'))
  const c = document.createElement('canvas'); c.width = c.height = S
  const g = c.getContext('2d')
  if (cut) {
    for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2; g.drawImage(flat, Math.cos(a) * cut, Math.sin(a) * cut) }
    g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fffdf6'; g.fillRect(0, 0, S, S); g.globalCompositeOperation = 'source-over'
  }
  g.drawImage(flat, 0, 0)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  return t
}

// Where each career sticker sits on the side of the case: along the depth, up from the desk, size, turn.
const SIDE = { data: [-0.72, 2.75, 1.25, 0.12], first: [0.62, 2.78, 1.3, 0.1], map: [-0.66, 1.42, 1.2, -0.1], lead: [0.56, 1.5, 1.32, 0.14], run: [1.0, 0.72, 0.78, -0.12], sun: [-1.08, 0.66, 0.56, 0.2] }

export async function createDesk(canvas, face, pictures) {
  await Promise.all(['750 40px Fraunces', 'italic 650 40px Fraunces', '600 40px Manrope'].map(f => document.fonts.load(f))).catch(() => {})
  const renderer = makeRenderer(canvas, Math.min(innerWidth, innerHeight) < 600 ? 1.5 : 1.75)
  renderer.toneMapping = THREE.NoToneMapping
  renderer.shadowMap.autoUpdate = false
  const scene = new THREE.Scene()
  scene.environment = studio(renderer, { room: '#b9ae99', key: 5, warm: 4, fill: 1.8, soft: true })
  scene.environmentIntensity = 0.55
  const camera = new THREE.PerspectiveCamera(28, 1, 0.05, 80)
  const sun = new THREE.DirectionalLight('#fff0d8', 1.9)
  sun.position.set(-4.5, 8, 7); sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 6; sun.shadow.blurSamples = 12; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 6, bottom: -4, near: 1, far: 24 })
  scene.add(sun)
  const desk = new THREE.Group()
  scene.add(desk)

  // Old plastic: a fine grain, a little yellowed.
  const grain = document.createElement('canvas'); grain.width = grain.height = 256
  const gg = grain.getContext('2d'), im = gg.createImageData(256, 256)
  for (let i = 0; i < im.data.length; i += 4) { im.data[i] = im.data[i + 1] = im.data[i + 2] = 110 + Math.random() * 60; im.data[i + 3] = 255 }
  gg.putImageData(im, 0, 0)
  const bump = new THREE.CanvasTexture(grain); bump.wrapS = bump.wrapT = THREE.RepeatWrapping; bump.repeat.set(5, 5)
  const plastic = (color, rough = 0.62) => new THREE.MeshStandardMaterial({ color, roughness: rough, bumpMap: bump, bumpScale: 0.35 })
  const beige = plastic('#e6dcc3'), pale = plastic('#f1ead8', 0.5), dim = plastic('#cbbfa4'), black = new THREE.MeshStandardMaterial({ color: '#1b1916', roughness: 0.5 })
  const box = (w, h, d, r, m, x, y, z, parent = desk) => { const b = new THREE.Mesh(new THREE.RoundedBoxGeometry(w, h, d, 6, r), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; parent.add(b); return b }
  box(W, H, D, 0.2, beige, 0, MID, 0)
  box(W - 0.5, 0.4, D - 0.5, 0.08, dim, 0, 0.2, 0)
  const FZ = D / 2
  // The frame around the screen stands a little proud of the case.
  const frame = rounded(2.86, 2.24, 0.24); frame.holes.push(rounded(2.34, 1.76, 0.2, new THREE.Path()))
  const bezel = new THREE.Mesh(new THREE.ExtrudeGeometry(frame, { depth: 0.05, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 5, curveSegments: 14 }), dim)
  const SY = MID + 0.4
  bezel.position.set(0, SY, FZ - 0.01); bezel.castShadow = bezel.receiveShadow = true; desk.add(bezel)
  // The glass bulges like an old tube.
  const tube = new THREE.PlaneGeometry(2.44, 1.86, 28, 22), tp = tube.attributes.position
  for (let i = 0; i < tp.count; i++) { const x = tp.getX(i) / 1.22, y = tp.getY(i) / 0.93; tp.setZ(i, 0.07 * (1 - x * x * 0.5 - y * y * 0.5)) }
  tube.computeVertexNormals()
  const sc = document.createElement('canvas'); sc.width = 1280; sc.height = 976
  const sg = sc.getContext('2d'), screenMap = new THREE.CanvasTexture(sc); screenMap.colorSpace = THREE.SRGBColorSpace; screenMap.anisotropy = 8
  const screen = new THREE.Mesh(tube, new THREE.MeshBasicMaterial({ map: screenMap, toneMapped: false })); screen.position.set(0, SY, FZ + 0.008); desk.add(screen)
  const glass = new THREE.Mesh(tube, new THREE.MeshPhysicalMaterial({ color: '#000000', transparent: true, opacity: 0.16, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, depthWrite: false })); glass.position.set(0, SY, FZ + 0.02); desk.add(glass)

  box(1.25, 0.09, 0.05, 0.02, black, 0.62, 0.92, FZ + 0.0)
  box(0.09, 0.09, 0.05, 0.02, new THREE.MeshStandardMaterial({ color: '#67c98f', emissive: '#2f9b62', emissiveIntensity: 0.9 }), 1.42, 0.92, FZ)
  for (let i = 0; i < 9; i++) box(1.5, 0.02, 0.07, 0.008, black, 0, BASE + H - 0.004, -0.95 + i * 0.14)

  // Keyboard, mouse and their wires.
  const kb = new THREE.Group(); kb.position.set(-0.1, 0.13, 2.75); kb.rotation.x = 0.09; desk.add(kb)
  box(3.5, 0.2, 1.3, 0.09, beige, 0, 0, 0, kb)
  const key = new THREE.RoundedBoxGeometry(0.2, 0.13, 0.2, 3, 0.035), keys = new THREE.InstancedMesh(key, pale, 14 * 4), m4 = new THREE.Matrix4()
  let n = 0
  for (let r = 0; r < 4; r++) for (let c = 0; c < 14; c++) keys.setMatrixAt(n++, m4.makeTranslation(-1.51 + c * 0.232, 0.14, -0.46 + r * 0.232))
  keys.castShadow = keys.receiveShadow = true; kb.add(keys)
  box(1.5, 0.13, 0.2, 0.035, pale, -0.1, 0.14, 0.47, kb); box(0.44, 0.13, 0.2, 0.035, new THREE.MeshStandardMaterial({ color: '#b53d2f', roughness: 0.5 }), 1.39, 0.14, 0.47, kb)
  box(0.52, 0.2, 0.78, 0.09, beige, 2.25, 0.12, 2.7); box(0.4, 0.05, 0.24, 0.02, pale, 2.25, 0.215, 2.46)
  const wire = pts => { const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 40, 0.028, 8), dim); t.castShadow = true; desk.add(t) }
  wire([[2.25, 0.12, 2.32], [2.3, 0.05, 1.7], [2.05, 0.04, 1.2], [1.9, 0.1, 0.6], [1.5, 0.3, 0.2]]); wire([[-1.2, 0.14, 2.14], [-1.3, 0.05, 1.8], [-1.0, 0.1, 1.45], [-0.9, 0.2, 1.1]])

  const stick = (name, size, turn, cut) => {
    const geo = new THREE.PlaneGeometry(size, size, 8, 8), p = geo.attributes.position
    // One corner has lifted a little over the years.
    for (let i = 0; i < p.count; i++) { const l = Math.max(0, (p.getX(i) - p.getY(i)) / size - 0.42); p.setZ(i, 0.012 + l * l * size * 0.5) }
    geo.computeVertexNormals()
    const s = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: sticker(name, cut), transparent: true, alphaTest: 0.4, roughness: 0.42, side: THREE.DoubleSide }))
    s.rotation.z = turn; s.castShadow = s.receiveShadow = true
    return s
  }
  const wall = new THREE.Group(); wall.position.x = -W / 2; wall.rotation.y = -Math.PI / 2; desk.add(wall)
  for (const [name, [z, y, size, turn]] of Object.entries(SIDE)) { const s = stick(name, size, turn); s.position.set(z, y, 0); wall.add(s) }
  const k = stick('k', 0.62, 0.14); k.position.set(-1.12, 0.9, FZ); desk.add(k)
  const note = stick('note', 0.86, -0.09, 0); note.position.set(1.2, 1.32, FZ + 0.12); desk.add(note)

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ color: '#3a2415', opacity: 0.2 }))
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor)

  // What the screen says.
  let portrait = null
  const img = new Image()
  img.onload = () => { portrait = img; paint(shown) }
  const drawn = pictures.map(p => Object.assign(new Image(), { onload: () => paint(shown), src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(p.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="672" height="840"')) }))
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(face)
  let shown = { mode: 'guide', line: '' }
  const paint = s => {
    shown = s
    if (s.mode === 'plain') { sg.fillStyle = s.color; sg.fillRect(0, 0, 1280, 976); screenMap.needsUpdate = true; dirty = true; return }
    if (s.mode === 'picture') {
      // The drawing sits in the middle; its own background colour fills the rest of the screen.
      sg.fillStyle = pictures[s.i].match(/fill="(#\w+)"/)[1]; sg.fillRect(0, 0, 1280, 976)
      if (drawn[s.i].complete && drawn[s.i].width) sg.drawImage(drawn[s.i], 252, 0, 776, 970)
      sg.fillStyle = 'rgba(255,255,255,.04)'; for (let y = 0; y < 976; y += 6) sg.fillRect(0, y, 1280, 2)
      screenMap.needsUpdate = true; dirty = true; return
    }
    sg.fillStyle = SCREEN; sg.fillRect(0, 0, 1280, 976)
      const glow = sg.createRadialGradient(640, 400, 40, 640, 488, 760); glow.addColorStop(0, '#2a7a62'); glow.addColorStop(0.7, SCREEN); glow.addColorStop(1, '#0a211b')
      sg.fillStyle = glow; sg.fillRect(0, 0, 1280, 976)
      sg.textAlign = 'center'; sg.fillStyle = '#eaf6e6'
      if (s.mode === 'guide') {
        if (portrait) sg.drawImage(portrait, 430, 170, 420, 420)
        sg.font = '600 58px Manrope'; sg.fillText(s.line + ' ', 640, 740)
        sg.fillRect(640 + sg.measureText(s.line).width / 2 + 8, 694, 24, 54)
      } else { sg.font = '750 210px Fraunces'; sg.fillText('Let’s', 640, 450); sg.font = 'italic 650 210px Fraunces'; sg.fillText('talk.', 640, 650) }
      sg.fillStyle = 'rgba(255,255,255,.035)'; for (let y = 0; y < 976; y += 6) sg.fillRect(0, y, 1280, 2)
    screenMap.needsUpdate = true; dirty = true
  }

  // Where the camera is: its place, what it looks at, and the turn of the computer. `still` is 1 where the pointer has no pull.
  const now = { x: 0, y: 3, z: 14, tx: 0, ty: 2, tz: 0, turn: 0, still: 0 }
  let dirty = true, wide = true
  const size = () => {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight
    renderer.setSize(w, h, false); camera.aspect = w / h; wide = w > 1000; camera.updateProjectionMatrix(); dirty = true
  }
  const mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), clamp = t => Math.max(0, Math.min(1, t))
  const half = Math.tan(14 * Math.PI / 180)
  const pose = (x, y, z, tx, ty, tz, turn, still = 0) => ({ x, y, z, tx, ty, tz, turn, still })
  const between = (a, b, t, lift = 0) => { for (const q in now) now[q] = mix(a[q], b[q], t); now.z += Math.sin(t * Math.PI) * lift }
  const away = () => wide ? 14.6 : Math.max(13, 5.1 / (half * camera.aspect) / 2 + 3)
  const glassPose = () => { const z = FZ + 0.16 + Math.min(0.62 / half, 0.8 / (half * camera.aspect)); return pose(0, SY, z, 0, SY, 0, 0, 1) }
  const side = name => {
    const [z, y, s] = SIDE[name], d = wide ? s / 0.62 / (2 * half) : s / 0.8 / (2 * half * camera.aspect)
    // On a wide window the sticker sits left of the card, on a phone above it.
    const cx = z + (wide ? d * half * camera.aspect * 0.46 : 0), cy = y - (wide ? 0 : d * half * 0.46)
    return pose(cx + (wide ? -0.5 : 0), cy + 0.12, W / 2 + d, cx, cy, W / 2, Math.PI / 2, 0.6)
  }
  const parked = () => { const d = away() * (wide ? 0.94 : 1.08), x = wide ? -d * half * camera.aspect * 0.52 : 0, y = wide ? 1.9 : 2 - d * half * 0.5; return pose(x, y + 1, d, x, y, 0, wide ? -0.34 : -0.2) }
  const goodbye = () => pose(0, 2.9, wide ? 13.8 : away(), 0, 2.75, 0, 0.3)
  const shots = {
    // From the whole desk into the glass of the screen. The distance shrinks by a steady ratio, which feels like constant speed.
    front(p) {
      const t = ease(clamp(p)), far = away(), g = glassPose()
      Object.assign(now, pose(0, mix(wide ? 3.1 : 3.9, SY, t), Math.exp(mix(Math.log(far), Math.log(g.z), t)), 0, mix(wide ? 2.25 : 2.75, SY, Math.min(1, t * 1.5)), 0, mix(-0.42, 0, t), t))
    },
    around(t, name) { between(glassPose(), side(name), ease(t), 5) },
    along(a, b, t) { between(side(a), side(b), t, 1.1) },
    park(t, name) { between(side(name), parked(), ease(t), 2) },
    close(t) { between(parked(), goodbye(), ease(t)) },
  }
  const point = { x: 0, y: 0 }, soft = { x: 0, y: 0 }
  size()
  addEventListener('resize', size)
  renderer.shadowMap.needsUpdate = true
  let lastTurn = 9
  return {
    renderer, size, paint, hidden: false,
    point(x, y) { point.x = x; point.y = y },
    shot(name, ...args) { shots[name](...args); dirty = true },
    frame(t, dt) {
      for (const q of ['x', 'y']) { const d = point[q] - soft[q]; if (Math.abs(d) > 0.001) { soft[q] += d * (1 - Math.exp(-dt * 4)); dirty = true } }
      if (!dirty) return
      dirty = false
      const loose = 1 - now.still
      desk.rotation.y = now.turn + soft.x * 0.13 * loose
      if (Math.abs(desk.rotation.y - lastTurn) > 0.015) { renderer.shadowMap.needsUpdate = true; lastTurn = desk.rotation.y }
      camera.position.set(now.x, now.y - soft.y * 0.25 * loose, now.z); camera.lookAt(now.tx, now.ty, now.tz)
      renderer.render(scene, camera)
    },
  }
}
