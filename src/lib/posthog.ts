import posthog from 'posthog-js'

export function initPostHog() {
  if (window.location.hostname !== "ritual.perro.cafe") return
  posthog.init(import.meta.env.VITE_POSTHOG_KEY, {
    api_host: import.meta.env.VITE_POSTHOG_HOST,
    capture_pageview: true,
    capture_pageleave: true,
    capture_exceptions: true,
  })
}

export { posthog }
