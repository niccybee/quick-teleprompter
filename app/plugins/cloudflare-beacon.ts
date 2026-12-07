import { cloudflareBeaconScript } from '~/utils/cloudflareBeacon'

/**
 * app.vue also installs the beacon, but Nuxt renders error.vue instead of
 * app.vue for 404/500 responses. Registering it here covers those pages.
 * The shared `cf-beacon` key keeps a single script tag when both run.
 */
export default defineNuxtPlugin(() => {
  const beacon = cloudflareBeaconScript(useRuntimeConfig().public.cfBeaconToken)

  if (beacon) {
    useHead({
      script: [beacon]
    })
  }
})
