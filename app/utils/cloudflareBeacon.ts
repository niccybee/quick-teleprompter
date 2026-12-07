export const CLOUDFLARE_BEACON_SRC = 'https://static.cloudflareinsights.com/beacon.min.js'

export interface CloudflareBeaconScript {
  key: 'cf-beacon'
  src: typeof CLOUDFLARE_BEACON_SRC
  defer: true
  'data-cf-beacon': string
}

/**
 * Cloudflare Web Analytics beacon for a manual (non-proxied) install.
 * Returns null when the token is missing so the page renders no script tag.
 * The payload is only `{ token }`. Leaving `spa` unset keeps automatic
 * soft-navigation tracking (History API / Navigation API) enabled.
 */
export function cloudflareBeaconScript(token: unknown): CloudflareBeaconScript | null {
  if (typeof token !== 'string') return null

  const trimmed = token.trim()
  if (!trimmed) return null

  return {
    key: 'cf-beacon',
    src: CLOUDFLARE_BEACON_SRC,
    defer: true,
    'data-cf-beacon': JSON.stringify({ token: trimmed })
  }
}
