import { cookies } from 'next/headers'
import { createHmac, randomBytes, timingSafeEqual } from 'crypto'

const SESSION_NAME = 'admin_session'
const SESSION_DURATION = 60 * 60 * 24 * 7 // 7 days in seconds

function getSessionSecret() {
  const adminPassword = process.env.ADMIN_PASSWORD

  if (!adminPassword) {
    console.error('ADMIN_PASSWORD not set in environment variables')
    return null
  }

  return adminPassword
}

function signSessionPayload(payload: string, secret: string) {
  return createHmac('sha256', secret).update(payload).digest('base64url')
}

function safeEqual(a: string, b: string) {
  const aBuffer = Buffer.from(a)
  const bBuffer = Buffer.from(b)

  if (aBuffer.length !== bBuffer.length) {
    return false
  }

  return timingSafeEqual(aBuffer, bBuffer)
}

export async function verifyPassword(password: string): Promise<boolean> {
  const adminPassword = process.env.ADMIN_PASSWORD
  if (!adminPassword) {
    console.error('ADMIN_PASSWORD not set in environment variables')
    return false
  }
  return password === adminPassword
}

export async function createSession(): Promise<void> {
  const cookieStore = await cookies()
  const secret = getSessionSecret()

  if (!secret) {
    return
  }

  const issuedAt = Date.now().toString()
  const nonce = randomBytes(16).toString('base64url')
  const payload = `${issuedAt}.${nonce}`
  const signature = signSessionPayload(payload, secret)
  const sessionToken = `${payload}.${signature}`

  cookieStore.set(SESSION_NAME, sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: SESSION_DURATION,
    path: '/',
  })
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_NAME)
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies()
  const session = cookieStore.get(SESSION_NAME)

  if (!session?.value) {
    return false
  }

  const secret = getSessionSecret()

  if (!secret) {
    return false
  }

  const parts = session.value.split('.')

  if (parts.length !== 3) {
    return false
  }

  const [issuedAt, nonce, signature] = parts
  const timestamp = Number(issuedAt)

  if (!Number.isFinite(timestamp) || Date.now() - timestamp > SESSION_DURATION * 1000) {
    return false
  }

  const expectedSignature = signSessionPayload(`${issuedAt}.${nonce}`, secret)
  return safeEqual(signature, expectedSignature)
}
