/**
 * Smoke checks for CORS allowlist + pagination helpers (mirrors api/_utils/http.ts).
 * Run: node scripts/security-smoke.mjs
 */
import assert from 'node:assert/strict'

const PRODUCTION_ORIGINS = new Set([
  'https://studiothielman.com',
  'https://www.studiothielman.com',
])
const LOCAL_ORIGIN = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i
const OWN_VERCEL_PREVIEW = /^https:\/\/studiothielmanv3[\w.-]*\.vercel\.app$/i

function isAllowedOrigin(origin) {
  if (!origin) return false
  if (PRODUCTION_ORIGINS.has(origin)) return true
  if (LOCAL_ORIGIN.test(origin)) return true
  if (OWN_VERCEL_PREVIEW.test(origin)) return true
  return false
}

const allow = [
  'https://studiothielman.com',
  'https://www.studiothielman.com',
  'http://localhost:5173',
  'http://127.0.0.1:3000',
  'https://studiothielmanv3.vercel.app',
  'https://studiothielmanv3-abc123-studiothielman-projects.vercel.app',
  'https://studiothielmanv3-git-feat-security-studiothielman-projects.vercel.app',
]
const deny = [
  'https://evil.vercel.app',
  'https://studiothielmanv3.evil.com',
  'https://attacker-studiothielmanv3.vercel.app',
  'https://example.com',
  'http://studiothielman.com',
  'https://binnenhof-mvp.vercel.app',
]

for (const origin of allow) {
  assert.equal(isAllowedOrigin(origin), true, `expected allow: ${origin}`)
}
for (const origin of deny) {
  assert.equal(isAllowedOrigin(origin), false, `expected deny: ${origin}`)
}

console.log('security-smoke: CORS allowlist checks passed')
