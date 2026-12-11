import type { APIRoute } from 'astro'
import {
  ACCESS_COOKIE,
  ACCESS_MAX_AGE_SECONDS,
  createAccessCookieValue,
  isEmailAllowed,
  isSiteAccessConfigured,
  passwordMatches,
  safeNextPath,
} from '@utils/siteAccess'

/**
 * Email must be on the allowlist and the password must match.
 * A wrong email and a wrong password return the same response.
 */
export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  if (!isSiteAccessConfigured()) return redirect('/', 303)

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return redirect('/access?error=denied', 303)
  }
  const email = String(form.get('email') ?? '')
  const password = String(form.get('password') ?? '')
  const nextPath = safeNextPath(String(form.get('next') ?? '/'))
  const allowed = isEmailAllowed(email) && passwordMatches(password)
  if (!allowed) {
    return redirect(`/access?next=${encodeURIComponent(nextPath)}&error=denied`, 303)
  }

  const session = createAccessCookieValue(email)
  if (!session) {
    return redirect(`/access?next=${encodeURIComponent(nextPath)}&error=denied`, 303)
  }

  const secure = new URL(request.url).protocol === 'https:'
  cookies.set(ACCESS_COOKIE, session, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure,
    maxAge: ACCESS_MAX_AGE_SECONDS,
  })

  return redirect(nextPath, 303)
}
