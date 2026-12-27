// The team graph: product in the middle, eight teams on cords around it.
// Real springs and collisions move the balls. When product guides a team, a bead runs down the cord and the ball bounces.
import { THREE, studio, makeRenderer } from './studio.js'

export async function createTeam(canvas, balls, { still = false } = {}) {
  const small = Math.min(innerWidth, innerHeight) < 600
  const renderer = makeRenderer(canvas, small ? 1.75 : 2)
  renderer.toneMapping = THREE.NoToneMapping
  const scene = new THREE.Scene()
  scene.environment = studio(renderer, { room: '#cfc6b4', key: 4, warm: 3, fill: 1.4 })
  scene.environmentIntensity = 0.62
  const camera = new THREE.PerspectiveCamera(26, 1, 1, 80)
  const sun = new THREE.DirectionalLight('#fff3df', 2.1)
  sun.position.set(-2.6, 5, 11); sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 12; sun.shadow.blurSamples = 20
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30 })
  scene.add(sun)
  // The paper behind the balls only shows their shadows.
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ color: '#3a2415', opacity: 0.17 }))
  paper.position.z = -1.5; paper.receiveShadow = true
  scene.add(paper)

  const sphere = new THREE.SphereGeometry(1, 48, 32)
  const make = (color, r) => {
    const mesh = new THREE.Mesh(sphere, new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.28 }))
    mesh.castShadow = true
    scene.add(mesh)
    return { mesh, r, size: r, p: new THREE.Vector3(), v: new THREE.Vector3(), home: new THREE.Vector3(), squash: 0, sv: 0, held: null }
  }
  const nodes = balls.map(b => make(b.color, b.r))
  const [hub, ...team] = nodes

  // A cord is a thin tube along a bent line. Its points are rewritten each frame.
  const SEG = 22, SIDE = 6, bend = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), q = new THREE.Vector3()
  const cords = team.map(() => {
    const g = new THREE.BufferGeometry(), pos = new Float32Array((SEG + 1) * SIDE * 3), index = []
    for (let i = 0; i < SEG; i++) for (let j = 0; j < SIDE; j++) { const k = (j + 1) % SIDE, u = i * SIDE; index.push(u + j, u + SIDE + j, u + k, u + k, u + SIDE + j, u + SIDE + k) }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(pos.length), 3)); g.setIndex(index)
    const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#4a4035', roughness: 0.7 }))
    mesh.frustumCulled = false; mesh.castShadow = true
    scene.add(mesh)
    return { mesh, sag: new THREE.Vector3(), sv: new THREE.Vector3() }
  })
  const along = (out, i, t) => {
    const n = team[i]
    bend.addVectors(hub.p, n.p).multiplyScalar(0.5).add(cords[i].sag)
    const s = 1 - t
    return out.set(0, 0, 0).addScaledVector(hub.p, s * s).addScaledVector(bend, 2 * s * t).addScaledVector(n.p, t * t)
  }
  const drawCord = (c, i) => {
    const pos = c.mesh.geometry.attributes.position, nor = c.mesh.geometry.attributes.normal
    for (let s = 0; s <= SEG; s++) {
      along(a, i, s / SEG); along(b, i, Math.min(1, s / SEG + 0.02)); along(q, i, Math.max(0, s / SEG - 0.02))
      b.sub(q); const len = Math.hypot(b.x, b.y) || 1, nx = -b.y / len, ny = b.x / len
      for (let j = 0; j < SIDE; j++) {
        const w = j / SIDE * Math.PI * 2, c1 = Math.cos(w), s1 = Math.sin(w), k = s * SIDE + j
        pos.setXYZ(k, a.x + nx * c1 * 0.038, a.y + ny * c1 * 0.038, a.z + s1 * 0.038); nor.setXYZ(k, nx * c1, ny * c1, s1)
      }
    }
    pos.needsUpdate = nor.needsUpdate = true
  }

  const beads = Array.from({ length: 4 }, () => {
    const mesh = new THREE.Mesh(sphere, new THREE.MeshStandardMaterial({ color: '#f6b73c', emissive: '#c96a12', emissiveIntensity: 0.5, roughness: 0.4 }))
    mesh.scale.setScalar(0.11); mesh.visible = false; mesh.castShadow = true
    scene.add(mesh)
    return { mesh, i: -1, t: 0, back: false }
  })
  const send = i => { const f = beads.find(x => x.i < 0); if (f) { f.i = i; f.t = 0; f.back = false } }
  const hit = (n, dir, power) => { n.v.addScaledVector(dir, power); n.sv -= power * 0.9 }

  let scale = 1, picked = -1, born = false
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    const shape = Math.sqrt(Math.min(1.7, Math.max(0.7, w / h))), rx = 3.05 * shape, ry = 3.05 / shape
    team.forEach((n, i) => { const t = -Math.PI / 2 + i * Math.PI * 2 / team.length + 0.2; n.home.set(Math.cos(t) * rx, -Math.sin(t) * ry, i % 2 ? 0.35 : -0.35) })
    camera.aspect = w / h
    const half = Math.tan(camera.fov * Math.PI / 360), d = Math.max((ry + 1.4) / half, (rx + 1.4) / half / camera.aspect)
    camera.position.set(0, 0, d); camera.updateProjectionMatrix()
    scale = h / 2 / (half * d)
    if (still || !born) { team.forEach(n => still ? n.p.copy(n.home) : n.p.copy(n.home).multiplyScalar(0.7)); born = true }
  }
  size()
  new ResizeObserver(size).observe(canvas)

  const mouse = new THREE.Vector3(99, 99, 0), dir = new THREE.Vector3(), out = new THREE.Vector3()
  const world = (x, y, v) => v.set((x - canvas.clientWidth / 2) / scale, (canvas.clientHeight / 2 - y) / scale, 0)

  const step = (dt, t) => {
    nodes.forEach((n, i) => {
      if (n.held) { n.p.lerp(n.held, 1); n.v.set(0, 0, 0); return }
      const k = i ? 20 : 34
      n.v.x += ((n.home.x - n.p.x) * k + (still ? 0 : Math.sin(t * 0.9 + i * 2.1) * 1.5)) * dt
      n.v.y += ((n.home.y - n.p.y) * k + (still ? 0 : Math.cos(t * 1.1 + i * 1.7) * 1.9)) * dt
      n.v.z += ((n.home.z + (i - 1 === picked ? 0.5 : 0) - n.p.z) * k) * dt
      // The pointer nudges a ball that it comes close to.
      dir.set(n.p.x - mouse.x, n.p.y - mouse.y, 0); const near = dir.length()
      if (i && near < n.size + 0.9 && near > n.size) n.v.addScaledVector(dir.normalize(), 7 * dt)
      n.v.multiplyScalar(Math.exp(-dt * 3.4))
      n.p.addScaledVector(n.v, dt)
    })
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const m = nodes[i], n = nodes[j], gap = m.size + n.size + 0.04
      dir.set(n.p.x - m.p.x, n.p.y - m.p.y, 0); const d = dir.length()
      if (d >= gap || !d) continue
      dir.divideScalar(d)
      const wi = m.held ? 0 : i ? 1 : 0.25, wj = n.held ? 0 : 1, sum = wi + wj || 1
      m.p.addScaledVector(dir, -(gap - d) * wi / sum); n.p.addScaledVector(dir, (gap - d) * wj / sum)
      const speed = out.subVectors(m.v, n.v).dot(dir)
      if (speed > 0) { m.v.addScaledVector(dir, -speed * 1.7 * wi / sum); n.v.addScaledVector(dir, speed * 1.7 * wj / sum); const s = Math.min(2.4, speed * 0.6); m.sv -= s; n.sv -= s }
    }
    nodes.forEach((n, i) => {
      n.sv += (-n.squash * 190 - n.sv * 9) * dt; n.squash = Math.max(-0.2, Math.min(0.2, n.squash + n.sv * dt))
      n.size += (n.r * (i && i - 1 === picked ? 1.16 : 1) - n.size) * (1 - Math.exp(-dt * 9))
    })
    cords.forEach((c, i) => {
      // Slack cords hang, tight ones straighten, and both swing.
      const slack = Math.max(0, 1.05 - team[i].p.distanceTo(hub.p) / (team[i].home.length() || 1)) * 1.4 + 0.12
      out.set(-(team[i].v.x) * 0.05, -slack - team[i].v.y * 0.05, 0).sub(c.sag).multiplyScalar(90 * dt)
      c.sv.add(out).multiplyScalar(Math.exp(-dt * 5)); c.sag.addScaledVector(c.sv, dt)
    })
  }

  const frame = (t, dt) => {
    for (let i = 0; i < 3; i++) step(dt / 3, t)
    nodes.forEach(n => {
      n.mesh.position.copy(n.p)
      n.mesh.scale.set(n.size * (1 - n.squash * 0.5), n.size * (1 + n.squash), n.size * (1 - n.squash * 0.5))
    })
    cords.forEach(drawCord)
    for (const f of beads) {
      f.mesh.visible = f.i >= 0
      if (f.i < 0) continue
      f.t += dt * 1.5
      const n = team[f.i], u = f.back ? 1 - f.t : f.t
      along(f.mesh.position, f.i, Math.max(0, Math.min(1, u)))
      if (f.t < 0.78) continue
      dir.subVectors(n.p, hub.p).normalize()
      if (f.back) { hit(hub, dir, -0.7); f.i = -1; continue }
      hit(n, dir, 3.2); f.back = true; f.t = 0.2
    }
    renderer.render(scene, camera)
    balls.forEach((b, i) => {
      const n = nodes[i], k = camera.position.z / (camera.position.z - n.p.z)
      b.place(canvas.clientWidth / 2 + n.p.x * scale * k, canvas.clientHeight / 2 - n.p.y * scale * k, n.size * scale * k)
    })
  }
  return {
    frame, size, renderer, send,
    pick(i) { picked = i },
    pointer(x, y) { x === null ? mouse.set(99, 99, 0) : world(x, y, mouse) },
    // While held, a ball is exactly where the hand is. Let go, and it leaves with the hand's speed.
    hold(i, x, y) { const n = nodes[i]; n.held ||= new THREE.Vector3(); world(x, y, n.held); n.held.z = n.p.z },
    drop(i, vx, vy) { const n = nodes[i]; if (!n.held) return; n.held = null; n.v.set(vx / scale, -vy / scale, 0).clampLength(0, 26) },
  }
}
