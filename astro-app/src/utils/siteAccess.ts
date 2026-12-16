// Server-only gate for the staging site.
//
// The site stays public until the allowlist, password, and signing secret are all set.
// A visitor must submit an allowlisted email and the shared password.
// A valid Sanity preview cookie still gets through so Presentation can iframe the site.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import {
  SITE_ACCESS_EMAILS,
  SITE_ACCESS_PASSWORD,
  SITE_ACCESS_SECRET,
} from 'astro:env/server'

export const ACCESS_COOKIE = 'site-access'
export const ACCESS_MAX_AGE_SECONDS = 14 * 24 * 60 * 60
const VERSION = 'v1'

export function allowedEmails(): string[] {
  return (SITE_ACCESS_EMAILS ?? '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean)
}

/** True only when the allowlist, password, and cookie signing secret are all set. */
export function isSiteAccessConfigured(): boolean {
  return allowedEmails().length > 0 && Boolean(SITE_ACCESS_PASSWORD) && Boolean(SITE_ACCESS_SECRET)
}

export function isEmailAllowed(email: string | undefined | null): boolean {
  if (!email) return false
  return allowedEmails().includes(email.trim().toLowerCase())
}

export function passwordMatches(input: string): boolean {
  const expected = SITE_ACCESS_PASSWORD ?? ''
  if (!expected || !input) return false
  const actualHash = createHash('sha256').update(input).digest()
  const expectedHash = createHash('sha256').update(expected).digest()
  return timingSafeEqual(actualHash, expectedHash)
}

function signingKey(): string | undefined {
  return SITE_ACCESS_SECRET || undefined
}

function sign(key: string, payload: string): string {
  return createHmac('sha256', key).update(payload).digest('base64url')
}

function signaturesMatch(expected: string, actual: string): boolean {
  const expectedBuf = Buffer.from(expected)
  const actualBuf = Buffer.from(actual)
  return expectedBuf.length === actualBuf.length && timingSafeEqual(expectedBuf, actualBuf)
}

/** Same-origin path only, so the post-login redirect cannot leave the site. */
export function safeNextPath(value: string | null | undefined): string {
  // Control characters (tab/newline are stripped by browsers, turning "/\t/evil.com" into "//evil.com") and backslashes.
  if (!value || /[\u0000-\u001F\u007F\\]/.test(value) || !value.startsWith('/')) return '/'
  try {
    const u = new URL(value, 'https://gate.invalid')
    if (u.origin !== 'https://gate.invalid') return '/'
    if (u.pathname.startsWith('/access') || u.pathname.startsWith('/api/access')) return '/'
    return u.pathname + u.search + u.hash
  } catch {
    return '/'
  }
}

export function isAccessExempt(pathname: string): boolean {
  if (pathname === '/access' || pathname === '/access/') return true
  if (pathname.startsWith('/api/access/')) return true
  // Astrobook pages are prerendered, so Astro gives them no cookies in dev and the
  // gate would loop. Astrobook is not in production builds, so this is dev-only.
  if (import.meta.env.DEV && (pathname === '/storybook' || pathname.startsWith('/storybook/'))) return true
  if (pathname.startsWith('/api/revalidate')) return true
  if (pathname.startsWith('/api/draft-mode/')) return true
  if (pathname === '/robots.txt' || pathname === '/favicon.svg' || pathname === '/favicon.ico') return true
  return false
}

export function createAccessCookieValue(email: string, now: number = Date.now()): string | null {
  const key = signingKey()
  if (!key) return null
  const expiresAt = now + ACCESS_MAX_AGE_SECONDS * 1000
  const normalised = email.trim().toLowerCase()
  const payload = `${VERSION}|${expiresAt}|${normalised}`
  return `${VERSION}.${expiresAt}.${Buffer.from(normalised).toString('base64url')}.${sign(key, payload)}`
}

export function isValidAccessCookieValue(value: string | undefined | null, now: number = Date.now()): boolean {
  if (!value) return false
  const key = signingKey()
  if (!key) return false

  const [version, expiresAtRaw, emailB64, signature, ...rest] = value.split('.')
  if (version !== VERSION || !expiresAtRaw || !emailB64 || !signature || rest.length > 0) return false
  if (!/^\d{1,16}$/.test(expiresAtRaw)) return false

  const expiresAt = Number(expiresAtRaw)
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= now) return false

  let email: string
  try {
    email = Buffer.from(emailB64, 'base64url').toString('utf8')
  } catch {
    return false
  }
  if (!isEmailAllowed(email)) return false

  const payload = `${VERSION}|${expiresAt}|${email}`
  return signaturesMatch(sign(key, payload), signature)
}
