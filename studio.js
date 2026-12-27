// A small photo studio: soft boxes in a dark room, baked into an environment map.
// Every reflection on the glass comes from these panels.
import * as THREE from './vendor/three.js'

export function studio(renderer, { key = 9, warm = 5, fill = 1.6, strips = false, room: wall = '#141414', soft = false } = {}) {
  const room = new THREE.Scene()
  const add = (w, h, x, y, z, color, power) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide })
    )
    m.position.set(x, y, z)
    m.lookAt(0, 0, 0)
    room.add(m)
  }
  room.add(new THREE.Mesh(
    new THREE.SphereGeometry(20, 32, 16),
    new THREE.MeshBasicMaterial({ color: wall, side: THREE.BackSide })
  ))
  add(7, 4, -5, 8, 3, '#fff4e6', key)
  add(1.2, 9, 9, 3, 1, '#ffeeda', warm)
  if (!strips) add(9, 1, 0, 5, -9, '#ffffff', key * 0.8)
  add(5, 5, -9, 1, 4, '#dfe4ea', fill)
  if (!soft) add(12, 12, 0, -9, 0, '#1a1918', 1)
  // Narrow panels behind the set, so flat glass picks up long, broken highlights.
  if (strips) for (const [a, w, p] of [[-40, 1.2, 3], [-14, 0.5, 4], [6, 1.8, 2], [32, 0.6, 4]]) {
    const r = a * Math.PI / 180
    add(w, 11, 11 * Math.sin(r), 8, -11 * Math.cos(r), '#fffaf2', p)
  }
  const pmrem = new THREE.PMREMGenerator(renderer)
  const map = pmrem.fromScene(room, strips ? 0.012 : 0.03).texture
  pmrem.dispose()
  return map
}

export function makeRenderer(canvas, maxRatio = 2) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  r.setPixelRatio(Math.min(devicePixelRatio, maxRatio))
  r.toneMapping = THREE.ACESFilmicToneMapping
  r.shadowMap.enabled = true
  r.shadowMap.type = THREE.VSMShadowMap
  return r
}

export { THREE }
