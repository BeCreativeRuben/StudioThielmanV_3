import type { VercelRequest, VercelResponse } from '@vercel/node'

const PRODUCTION_ORIGINS = new Set([
  'https://studiothielman.com',
  'https://www.studiothielman.com',
])

/** Local Vite / Express during development. */
const LOCAL_ORIGIN = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i

/**
 * Studio Thielman production project's own Vercel previews only
 * (e.g. studiothielmanv3.vercel.app, studiothielmanv3-git-…-….vercel.app).
 * Deliberately does NOT allow arbitrary *.vercel.app origins.
 */
const OWN_VERCEL_PREVIEW = /^https:\/\/studiothielmanv3[\w.-]*\.vercel\.app$/i

const SUBMISSION_STATUSES = new Set([
  'new',
  'contacted',
  'scheduled',
  'in-progress',
  'completed',
  'rejected',
])

export function clientIp(req: VercelRequest): string {
  const xf = req.headers['x-forwarded-for']
  const raw = Array.isArray(xf) ? xf[0] : xf
  return (raw?.split(',')[0] || req.socket?.remoteAddress || 'unknown').trim()
}

function extraAllowedOrigins(): Set<string> {
  const set = new Set<string>()
  const vercelUrl = process.env.VERCEL_URL?.trim()
  if (vercelUrl) {
    set.add(vercelUrl.startsWith('https://') ? vercelUrl : `https://${vercelUrl}`)
  }
  const extra = process.env.CORS_ALLOWED_ORIGINS
  if (extra) {
    for (const part of extra.split(',')) {
      const origin = part.trim()
      if (origin) set.add(origin)
    }
  }
  return set
}

export function isAllowedOrigin(origin: string): boolean {
  if (!origin) return false
  if (PRODUCTION_ORIGINS.has(origin)) return true
  if (LOCAL_ORIGIN.test(origin)) return true
  if (OWN_VERCEL_PREVIEW.test(origin)) return true
  if (extraAllowedOrigins().has(origin)) return true
  return false
}

/** Reflect only first-party (and allowlisted) origins. Same-origin browser calls still send Origin. */
export function applyCors(req: VercelRequest, res: VercelResponse): void {
  const origin = typeof req.headers.origin === 'string' ? req.headers.origin : ''
  if (origin && isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Vary', 'Origin')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
    res.setHeader('Access-Control-Max-Age', '86400')
  }
}

const memoryBuckets = new Map<string, { count: number; reset: number }>()

function memoryRateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now()
  const bucket = memoryBuckets.get(key)
  if (!bucket || bucket.reset < now) {
    memoryBuckets.set(key, { count: 1, reset: now + windowMs })
    return true
  }
  bucket.count += 1
  return bucket.count <= limit
}

/**
 * Optional distributed rate limit via Upstash Redis REST.
 * When UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN are unset or the call fails,
 * falls back to the in-memory per-instance limiter (same behaviour as before).
 */
async function upstashRateLimit(key: string, limit: number, windowMs: number): Promise<boolean | null> {
  const base = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/$/, '')
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!base || !token) return null

  const redisKey = `rl:${key}`
  const windowSec = Math.max(1, Math.ceil(windowMs / 1000))

  try {
    const res = await fetch(`${base}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        ['INCR', redisKey],
        // NX: only set TTL when the key has none (fixed window). Falls back to memory if unsupported.
        ['EXPIRE', redisKey, String(windowSec), 'NX'],
      ]),
    })
    if (!res.ok) return null
    const data = (await res.json()) as Array<{ result?: number; error?: string } | number>
    if (Array.isArray(data) && data.some((row) => row && typeof row === 'object' && row.error)) {
      return null
    }
    const incrRaw = data[0]
    const count =
      typeof incrRaw === 'number'
        ? incrRaw
        : typeof incrRaw?.result === 'number'
          ? incrRaw.result
          : NaN
    if (!Number.isFinite(count)) return null
    return count <= limit
  } catch {
    return null
  }
}

/** Returns true when the request is still within the limit. */
export async function rateLimit(key: string, limit: number, windowMs: number): Promise<boolean> {
  const distributed = await upstashRateLimit(key, limit, windowMs)
  if (distributed !== null) return distributed
  return memoryRateLimit(key, limit, windowMs)
}

export function isHoneypotFilled(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0
}

/** Clamp pagination query params used by admin list endpoints. */
export function parsePagination(
  limitRaw: unknown,
  offsetRaw: unknown,
  opts: { defaultLimit?: number; maxLimit?: number } = {}
): { limit: number; offset: number } | null {
  const defaultLimit = opts.defaultLimit ?? 100
  const maxLimit = opts.maxLimit ?? 200
  const limit =
    limitRaw === undefined || limitRaw === null || limitRaw === ''
      ? defaultLimit
      : parseInt(String(Array.isArray(limitRaw) ? limitRaw[0] : limitRaw), 10)
  const offset =
    offsetRaw === undefined || offsetRaw === null || offsetRaw === ''
      ? 0
      : parseInt(String(Array.isArray(offsetRaw) ? offsetRaw[0] : offsetRaw), 10)

  if (!Number.isFinite(limit) || !Number.isFinite(offset) || limit < 1 || offset < 0) {
    return null
  }
  return { limit: Math.min(limit, maxLimit), offset }
}

export function parsePositiveIntId(raw: unknown): number | null {
  const value = Array.isArray(raw) ? raw[0] : raw
  if (typeof value !== 'string' && typeof value !== 'number') return null
  const id = typeof value === 'number' ? value : parseInt(value, 10)
  if (!Number.isInteger(id) || id < 1) return null
  return id
}

export function isAllowedSubmissionStatus(status: unknown): status is string {
  return typeof status === 'string' && SUBMISSION_STATUSES.has(status)
}

export function clampString(value: unknown, max: number): string | undefined {
  if (value === undefined || value === null) return undefined
  if (typeof value !== 'string') return undefined
  return value.slice(0, max)
}
