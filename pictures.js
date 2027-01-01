// One small drawing for each kind of problem, shown on the screen of the computer.
const I = '#11100e', C = '#fbf8f0', card = (bg, art) => `<svg viewBox="0 0 224 280" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect width="224" height="280" fill="${bg}"/>${art}</svg>`
export const pictures = [
  // Rules nobody has written down: two people, two answers.
  card('#e8743b', `<path d="M28 60h112a12 12 0 0 1 12 12v44a12 12 0 0 1-12 12H72l-24 24v-24H28a12 12 0 0 1-12-12V72a12 12 0 0 1 12-12z" fill="${C}"/><path d="m64 94 14 14 28-28" stroke="#1f5a45" stroke-width="11"/><path d="M84 164h112a12 12 0 0 1 12 12v44a12 12 0 0 1-12 12h-20v24l-24-24H84a12 12 0 0 1-12-12v-44a12 12 0 0 1 12-12z" fill="${I}"/><path d="m118 198 14 14 28-28" stroke="#f3c74f" stroke-width="11"/>`),
  // Customers who all work differently: the same frame, another shape in each.
  card('#23497a', `<g fill="${C}"><rect x="24" y="52" width="80" height="80" rx="10"/><rect x="120" y="52" width="80" height="80" rx="10"/><rect x="24" y="148" width="80" height="80" rx="10"/><rect x="120" y="148" width="80" height="80" rx="10"/></g><circle cx="64" cy="92" r="24" fill="#b53d2f"/><path d="m160 66 26 48h-52z" fill="#e5a52b"/><rect x="42" y="166" width="44" height="44" fill="#1f5a45"/><path d="M136 188h48M160 164v48" stroke="#e8743b" stroke-width="16"/>`),
  // Work that can't be wrong: a lock.
  card('#1f5a45', `<path d="M72 132V98a40 40 0 0 1 80 0v34" stroke="${C}" stroke-width="18"/><rect x="44" y="126" width="136" height="104" rx="16" fill="#e5a52b"/><path d="m84 180 20 20 38-40" stroke="${I}" stroke-width="14"/>`),
  // Two systems that disagree: two clocks.
  card('#f3c74f', `<circle cx="86" cy="106" r="62" fill="${C}" stroke="${I}" stroke-width="8"/><path d="M86 70v36l26 14" stroke="#b53d2f" stroke-width="9"/><circle cx="142" cy="188" r="62" fill="${C}" stroke="${I}" stroke-width="8"/><path d="M142 150v38l-28 6" stroke="#23497a" stroke-width="9"/>`),
  // A product entering a new market: a door, and light behind it.
  card('#3b7890', `<path d="M0 232h224v48H0z" fill="${I}"/><rect x="66" y="56" width="92" height="176" fill="#f3c74f"/><path d="M66 56l-38 22v176l38-22z" fill="${C}"/><circle cx="54" cy="160" r="5" fill="${I}"/><path d="M66 232h92l40 48H50z" fill="#f3c74f" opacity=".7"/>`),
]
// One drawing for each project, in the order of the list on the page.
export const projectPictures = [
  // The Alexa guide: a speaker that answers back.
  card('#143c32', `<path d="M92 40h92a12 12 0 0 1 12 12v40a12 12 0 0 1-12 12h-44l-24 22v-22H92a12 12 0 0 1-12-12V52a12 12 0 0 1 12-12z" fill="${C}"/><path d="M104 72h.1M138 72h.1M172 72h.1" stroke="#b53d2f" stroke-width="13"/><path d="M36 190a76 62 0 0 1 152 0v18a76 32 0 0 1-152 0z" fill="#e5a52b"/><path d="M36 200a76 32 0 0 0 152 0" stroke="${I}" stroke-width="5" opacity=".25"/><ellipse cx="112" cy="160" rx="42" ry="14" stroke="#7fd0e8" stroke-width="8"/>`),
]
