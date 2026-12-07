<script setup lang="ts">
import { cloudflareBeaconScript } from '~/utils/cloudflareBeacon'

const beacon = cloudflareBeaconScript(useRuntimeConfig().public.cfBeaconToken)

// Normal routes. The cloudflare-beacon plugin repeats this for error pages.
if (beacon) {
  useHead({
    script: [beacon]
  })
}
</script>

<template>
  <UApp>
    <NuxtPage />
  </UApp>
</template>
