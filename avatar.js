// The guide's face: a small drawn portrait. It blinks, looks at the pointer and moves its mouth with the voice.
let n = 0
export function avatar() {
  const id = 'av' + n++
  const box = document.createElement('span')
  box.className = 'avatar'
  box.setAttribute('aria-hidden', 'true')
  box.innerHTML = `<svg viewBox="0 0 96 96">
  <defs>
    <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dfe6ff"/><stop offset="1" stop-color="#9fb2f2"/></linearGradient>
    <linearGradient id="${id}s" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#d29b74"/><stop offset="1" stop-color="#b97b55"/></linearGradient>
    <linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a302d"/><stop offset="1" stop-color="#17120f"/></linearGradient>
    <clipPath id="${id}c"><circle cx="48" cy="48" r="48"/></clipPath>
    <clipPath id="${id}m"><path d="M40.5 58.2q7.5 2 15 0q-.8 7.6-7.500 7.600t-7.500-7.600z"/></clipPath>
  </defs>
  <g clip-path="url(#${id}c)">
    <path fill="url(#${id}b)" d="M0 0h96v96H0z"/>
    <path fill="#fff" d="M37 73h22l3 25H34z"/>
    <path fill="#1d2747" d="M8 100c0-16 9-22 28-26l12 21 12-21c19 4 28 10 28 26z"/>
    <path fill="#2c3a68" d="M36 73.500l-6 4 3 7-3 2.500 14 12 4-4zM60 73.500l6 4-3 7 3 2.500-14 12-4-4z"/>
    <path fill="#a96d49" d="M40 62h16v11q-8 9-16 0z"/>
    <g class="head">
      <ellipse cx="28.500" cy="48" rx="3.600" ry="5.400" fill="#bd8058"/><ellipse cx="67.500" cy="48" rx="3.600" ry="5.400" fill="#b2744e"/>
      <path fill="url(#${id}s)" d="M29 38c0-14 8-20 19-20s19 6 19 20v9c0 14-9 23.500-19 23.500S29 61 29 47z"/>
      <path fill="url(#${id}h)" d="M27.500 44c-3-17 6-30 22-30.500 13-.4 21 8 19.500 21-.3 4-1 7-1.800 9.500-1.400-7-3.200-10.500-6.200-13.500-7 3-17 3-24-1-4 3-7 7-9.500 14.500z"/>
      <path fill="none" stroke="#5c4c46" stroke-width="1" stroke-linecap="round" d="M38 24c7-5 16-6 23-1M41 27c6-3 12-3 18-1"/>
      <path class="brow" fill="none" stroke="#231a17" stroke-width="2.200" stroke-linecap="round" d="M35.500 40.500q4-2.600 8-.8M52.500 39.700q4-1.800 8 .8"/>
      <g class="eyes"><g class="look"><ellipse cx="40" cy="47" rx="2.300" ry="2.900" fill="#1a1412"/><ellipse cx="56" cy="47" rx="2.300" ry="2.900" fill="#1a1412"/><circle cx="40.900" cy="46" r=".8" fill="#fff"/><circle cx="56.900" cy="46" r=".8" fill="#fff"/></g></g>
      <path fill="none" stroke="#9c6241" stroke-width="1.600" stroke-linecap="round" d="M48.500 48.500l1.300 5q-1.500 1.200-3.200.4"/>
      <path class="smile" fill="none" stroke="#6f3324" stroke-width="2" stroke-linecap="round" d="M41.500 60q6.500 4.600 13 0"/>
      <g class="mouth"><path fill="#5a1f1c" d="M40.500 58.200q7.500 2 15 0q-.8 7.600-7.500 7.600t-7.500-7.600z"/><g clip-path="url(#${id}m)"><path fill="#fff" d="M40 57h16v3.800q-8 1.600-16 0z"/><ellipse cx="48" cy="66" rx="4.500" ry="2.400" fill="#c4574f"/></g></g>
    </g>
  </g></svg>`
  const s = box.style
  return {
    el: box,
    look(x, y) { s.setProperty('--x', x.toFixed(2) + 'px'); s.setProperty('--y', y.toFixed(2) + 'px') },
    talk(v) { const open = v > 0.04; box.classList.toggle('open', open); if (open) s.setProperty('--m', (0.25 + v * 0.85).toFixed(2)) },
  }
}
