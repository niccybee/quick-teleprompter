import { describe, expect, it } from 'vitest'
import { CLOUDFLARE_BEACON_SRC, cloudflareBeaconScript } from '../app/utils/cloudflareBeacon'

describe('cloudflareBeaconScript', () => {
  it('returns no script when the token is unset, empty, or whitespace', () => {
    expect(cloudflareBeaconScript(undefined)).toBeNull()
    expect(cloudflareBeaconScript(null)).toBeNull()
    expect(cloudflareBeaconScript('')).toBeNull()
    expect(cloudflareBeaconScript('   ')).toBeNull()
    expect(cloudflareBeaconScript(42)).toBeNull()
  })

  it('builds the manual beacon tag and leaves SPA tracking enabled', () => {
    const script = cloudflareBeaconScript('  beacon-token-123  ')

    expect(script).toEqual({
      key: 'cf-beacon',
      src: CLOUDFLARE_BEACON_SRC,
      defer: true,
      'data-cf-beacon': '{"token":"beacon-token-123"}'
    })

    const payload = JSON.parse(script!['data-cf-beacon'])
    expect(payload).toEqual({ token: 'beacon-token-123' })
    expect(payload).not.toHaveProperty('spa')
  })

  it('escapes tokens so the data attribute stays valid JSON', () => {
    const script = cloudflareBeaconScript('say "hi" \\ end')
    const payload = JSON.parse(script!['data-cf-beacon'])

    expect(payload).toEqual({ token: 'say "hi" \\ end' })
  })
})
