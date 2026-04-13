'use client'

// ─────────────────────────────────────────────
// useAnalytics — Thin hook wrapping the analytics service
// Provides a single import point for all GA4 tracking functions
// ─────────────────────────────────────────────

import {
  trackViewItem,
  trackAddToCart,
  trackBeginCheckout,
  trackPurchase,
  trackFormValidationError,
} from '@/lib/analytics/events'

export function useAnalytics() {
  return {
    trackViewItem,
    trackAddToCart,
    trackBeginCheckout,
    trackPurchase,
    trackFormValidationError,
  }
}
