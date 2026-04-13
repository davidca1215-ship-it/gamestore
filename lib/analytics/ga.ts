// ─────────────────────────────────────────────
// Analytics Service — GA4 transport layer
// Delegates to the official @next/third-parties/google API.
// The <GoogleAnalytics> component in app/layout.tsx loads gtag.js;
// this module only wraps sendGAEvent for type-safety.
// ─────────────────────────────────────────────

import { sendGAEvent } from '@next/third-parties/google'
import type { GtagEventName, EventPayload } from '@/types/analytics'

// Re-export so the rest of the codebase has a single import point.
export { sendGAEvent }

/**
 * Typed wrapper around sendGAEvent.
 * Keeps the call-sites in events.ts unchanged.
 */
export function sendTypedGAEvent(
  eventName: GtagEventName,
  payload: Omit<EventPayload, 'event'>,
): void {
  // sendGAEvent is safe to call on the server (it no-ops there).
  sendGAEvent('event', eventName, payload)
}

/**
 * Manual page-view helper — only needed if you disable
 * Enhanced Measurement in the GA4 dashboard.
 * With Enhanced Measurement ON (default), GA4 tracks navigation
 * automatically, so you rarely need to call this.
 */
export function trackPageView(url: string): void {
  sendGAEvent('event', 'page_view', { page_path: url })
}
