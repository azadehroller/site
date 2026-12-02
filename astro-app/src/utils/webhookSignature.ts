// Verify the `sanity-webhook-signature` header Sanity sends with GROQ-powered
// webhooks. Same scheme as the official @sanity/webhook package:
//   header:    "t=<timestamp ms>,v1=<signature>"
//   signature: base64url(HMAC-SHA256(secret, `${timestamp}.${rawBody}`)), no padding
// Compared in constant time. Kept free of Astro imports so it can be unit-tested.
import { createHmac, timingSafeEqual } from 'node:crypto'

export const SIGNATURE_HEADER_NAME = 'sanity-webhook-signature'

const SIGNATURE_HEADER = /^t=(\d+)[, ]+v1=([^, ]+)$/
// Same lower bound as @sanity/webhook (2021-01-01): rejects nonsense timestamps.
const MINIMUM_TIMESTAMP = 1609459200000

export function isValidSanityWebhookSignature(
  rawBody: string,
  signatureHeader: string | null | undefined,
  secret: string | null | undefined,
): boolean {
  if (!secret || !signatureHeader) return false

  const match = SIGNATURE_HEADER.exec(signatureHeader.trim())
  if (!match) return false

  const timestamp = Number(match[1])
  if (!Number.isSafeInteger(timestamp) || timestamp < MINIMUM_TIMESTAMP) return false

  const expected = Buffer.from(
    createHmac('sha256', secret).update(`${match[1]}.${rawBody}`).digest('base64url'),
  )
  const actual = Buffer.from(match[2])
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}
