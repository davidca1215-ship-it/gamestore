// ─────────────────────────────────────────────
// Analytics types — GA4 Ecommerce spec
// ─────────────────────────────────────────────

export type GtagEventName =
  | 'view_item'
  | 'add_to_cart'
  | 'remove_from_cart'
  | 'begin_checkout'
  | 'purchase'
  | 'form_error'

/** GA4 Ecommerce item — conforms to gtag spec */
export interface EcommerceItem {
  item_id: string
  item_name: string
  item_category: string     // genre
  item_variant: string      // platform
  price: number
  quantity?: number
}

/** Union payload for all supported GA4 events */
export type EventPayload =
  | ViewItemPayload
  | AddToCartPayload
  | BeginCheckoutPayload
  | PurchasePayload
  | FormErrorPayload

export interface ViewItemPayload {
  event: 'view_item'
  currency: 'USD'
  value: number
  items: EcommerceItem[]
}

export interface AddToCartPayload {
  event: 'add_to_cart'
  currency: 'USD'
  value: number
  items: EcommerceItem[]
}

export interface BeginCheckoutPayload {
  event: 'begin_checkout'
  currency: 'USD'
  value: number
  items: EcommerceItem[]
}

export interface PurchasePayload {
  event: 'purchase'
  transaction_id: string
  currency: 'USD'
  value: number
  items: EcommerceItem[]
}

export interface FormErrorPayload {
  event: 'form_error'
  form_name: 'checkout'
  field_name: string
  error_message: string
}
