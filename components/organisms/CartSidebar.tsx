'use client'

// ─────────────────────────────────────────────
// Organism — CartSidebar
// Slide-in panel with cart items, total, and checkout CTA
// ─────────────────────────────────────────────

import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { useAnalytics } from '@/hooks/useAnalytics'
import { cartTotal, cartItemCount } from '@/types/cart'
import { CartItemRow } from '@/components/molecules/CartItemRow'
import { Button } from '@/components/atoms/Button'

export function CartSidebar() {
  const { cart, isOpen, closeCart, clearCart } = useCart()
  const { trackBeginCheckout } = useAnalytics()

  const total = cartTotal(cart)
  const count = cartItemCount(cart)

  function handleBeginCheckout() {
    trackBeginCheckout(cart)
    closeCart()
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={[
          'fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300',
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        ].join(' ')}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Panel */}
      <aside
        className={[
          'fixed right-0 top-0 z-50 h-full w-full max-w-[420px]',
          'bg-[#161618] border-l border-white/5 shadow-2xl',
          'flex flex-col transition-transform duration-300 ease-out',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        ].join(' ')}
        aria-label="Carrito de compras"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <h2 className="font-semibold text-gray-100">Carrito</h2>
            {count > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-violet-600/20 text-violet-300 text-xs font-medium">
                {count} {count === 1 ? 'item' : 'items'}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {count > 0 && (
              <button
                onClick={clearCart}
                className="text-xs text-gray-600 hover:text-red-400 transition-colors"
              >
                Vaciar
              </button>
            )}
            <button
              onClick={closeCart}
              className="p-1.5 rounded-lg hover:bg-white/5 text-gray-500 hover:text-gray-300 transition-colors"
              aria-label="Cerrar carrito"
            >
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-5 py-2">
          {cart.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-16">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-gray-300">Tu carrito está vacío</p>
                <p className="text-sm text-gray-600 mt-1">Agrega juegos para empezar</p>
              </div>
              <Button variant="ghost" size="sm" onClick={closeCart}>
                Explorar catálogo
              </Button>
            </div>
          ) : (
            cart.items.map((item) => (
              <CartItemRow key={item.product.id} item={item} />
            ))
          )}
        </div>

        {/* Footer — total + checkout */}
        {cart.items.length > 0 && (
          <div className="px-5 py-5 border-t border-white/5 bg-[#0D0D0F]/50 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Subtotal</span>
              <span className="text-xl font-bold text-cyan-400">${total.toFixed(2)}</span>
            </div>
            <p className="text-xs text-gray-600">Envío calculado en el checkout</p>
            <Link href="/checkout" onClick={handleBeginCheckout} className="block">
              <Button size="lg" className="w-full">
                Ir al checkout →
              </Button>
            </Link>
          </div>
        )}
      </aside>
    </>
  )
}
