// ─────────────────────────────────────────────
// Analytics Service — Domain event functions
// Maps domain objects → GA4 Ecommerce payloads
// Uses the official @next/third-parties/google API via ga.ts
// ─────────────────────────────────────────────

import { sendTypedGAEvent as sendGAEvent } from './ga'
import type { Product } from '@/types/product'
import type { Cart } from '@/types/cart'
import type { EcommerceItem } from '@/types/analytics'
import { cartTotal } from '@/types/cart'

// ─── Mapper ───────────────────────────────────

function toEcommerceItem(product: Product, quantity = 1): EcommerceItem {
  return {
    item_id: product.id,
    item_name: product.name,
    item_category: product.genre,
    item_variant: product.platform,
    price: product.price,
    quantity,
  }
}

// ─── Ecommerce events ─────────────────────────

/** Fired when a user views a product detail page */
export function trackViewItem(product: Product): void {
  sendGAEvent('view_item', {
    currency: 'USD',
    value: product.price,
    items: [toEcommerceItem(product)],
  })
}

/** Fired when a user adds a product to the cart */
export function trackAddToCart(product: Product, quantity: number): void {
  sendGAEvent('add_to_cart', {
    currency: 'USD',
    value: product.price * quantity,
    items: [toEcommerceItem(product, quantity)],
  })
}

/** Fired when a user clicks "Proceed to checkout" */
export function trackBeginCheckout(cart: Cart): void {
  sendGAEvent('begin_checkout', {
    currency: 'USD',
    value: cartTotal(cart),
    items: cart.items.map((ci) => toEcommerceItem(ci.product, ci.quantity)),
  })
}

/** Fired when the user completes a purchase */
export function trackPurchase(cart: Cart, orderId: string): void {
  sendGAEvent('purchase', {
    transaction_id: orderId,
    currency: 'USD',
    value: cartTotal(cart),
    items: cart.items.map((ci) => toEcommerceItem(ci.product, ci.quantity)),
  })
}

// ─── Form validation events ───────────────────

/** Fired when a checkout form field fails validation */
export function trackFormValidationError(
  fieldName: string,
  errorMessage: string,
): void {
  sendGAEvent('form_error', {
    form_name: 'checkout',
    field_name: fieldName,
    error_message: errorMessage,
  } as Omit<import('@/types/analytics').FormErrorPayload, 'event'>)
}
