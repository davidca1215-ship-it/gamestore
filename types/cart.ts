// ─────────────────────────────────────────────
// Domain types — Cart
// ─────────────────────────────────────────────

import type { Product } from './product'

export interface CartItem {
  product: Product
  quantity: number
}

export interface Cart {
  items: CartItem[]
}

// ─── Derived helpers ──────────────────────────

export function cartTotal(cart: Cart): number {
  return cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  )
}

export function cartItemCount(cart: Cart): number {
  return cart.items.reduce((sum, item) => sum + item.quantity, 0)
}
