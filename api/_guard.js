// Shared limits. They live in memory, so each server instance counts on its own.
// Groq's free plan is the hard stop behind them: it refuses, and never bills.
const crypto = require('crypto')

const hits = new Map()
let day = '', used = {}

// Previews never use the key, so a forgotten test link can't spend the live site's allowance.
exports.key = () => process.env.VERCEL_ENV === 'preview' ? '' : process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY

// Only the site's own pages may ask. Other addresses of the same project, such as old deployments, are refused.
const HOSTS = new Set(['kartik-product.vercel.app', 'portfolio-xi-gilt-35.vercel.app', process.env.VERCEL_PROJECT_PRODUCTION_URL].filter(Boolean))
exports.sameSite = req => {
  const site = req.headers['sec-fetch-site']
  if (!HOSTS.has(req.headers.host) || (site && site !== 'same-origin')) return false
  const from = req.headers.origin || req.headers.referer
  if (!from) return site === 'same-origin'
  try { return new URL(from).host === req.headers.host } catch { return false }
}

exports.allow = (req, kind, { minute, visitor, total }) => {
  const now = Date.now(), today = new Date(now).toISOString().slice(0, 10)
  if (today !== day) { day = today; used = {}; hits.clear() }
  const ip = String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim()
  const id = kind + crypto.createHash('sha256').update(day + ip).digest('hex').slice(0, 16)
  const mine = hits.get(id) || { all: 0, recent: [] }
  mine.recent = mine.recent.filter(t => now - t < 60000)
  if ((used[kind] || 0) >= total || mine.all >= visitor || mine.recent.length >= minute) return false
  mine.recent.push(now); mine.all++; hits.set(id, mine)
  used[kind] = (used[kind] || 0) + 1
  return true
}

// Only text this server wrote can be spoken, so nobody can use the voice for their own words.
exports.sign = text => crypto.createHmac('sha256', exports.key() || 'none').update('speak:' + text).digest('base64url').slice(0, 32)
exports.signed = (text, sig) => {
  const a = Buffer.from(exports.sign(text)), b = Buffer.from(String(sig))
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}
