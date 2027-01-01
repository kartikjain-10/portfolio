// GET /api/speak?text=...&sig=... -> audio. Cached, so a repeated answer is only made once.
const { key, sameSite, allow, signed } = require('./_guard')

module.exports = async (req, res) => {
  const { text = '', sig = '' } = req.query
  if (req.method !== 'GET') return res.status(405).end()
  // An extra parameter would get past the cache and pay for the same clip again.
  if (!sameSite(req) || Object.keys(req.query).some(k => k !== 'text' && k !== 'sig')) return res.status(403).end()
  if (typeof text !== 'string' || !text || text.length > 200 || !key() || !signed(text, sig)) return res.status(403).end()
  if (!allow(req, 'speak', { minute: 12, visitor: 40, total: 90 })) return res.status(429).end()
  try {
    const r = await fetch('https://api.groq.com/openai/v1/audio/speech', {
      method: 'POST',
      headers: { authorization: `Bearer ${key()}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        model: 'canopylabs/orpheus-v1-english', voice: 'daniel', response_format: 'wav',
        input: text.replace(/KINETIQ/g, 'Kinetic'),
      }),
      signal: AbortSignal.timeout(20000),
    })
    if (!r.ok) {
      const why = (await r.json().catch(() => ({}))).error?.code || r.status
      console.error('groq voice', why)
      return res.status(502).json({ error: 'voice' })
    }
    res.setHeader('Content-Type', 'audio/wav')
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=2592000')
    res.status(200).send(Buffer.from(await r.arrayBuffer()))
  } catch (e) {
    console.error('speak', e.name)
    res.status(504).end()
  }
}
