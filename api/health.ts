import type { VercelRequest, VercelResponse } from '@vercel/node'
import { applyCors } from './_utils/http.js'

export default function handler(req: VercelRequest, res: VercelResponse) {
  applyCors(req, res)
  res.setHeader('Cache-Control', 'no-store')

  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD, OPTIONS')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  return res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  })
}
