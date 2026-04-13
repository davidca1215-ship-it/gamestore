'use client'

// ─────────────────────────────────────────────
// Template — CheckoutTemplate
// Manages checkout flow state (form → success)
// ─────────────────────────────────────────────

import { useState } from 'react'
import Link from 'next/link'
import { CheckoutForm } from '@/components/organisms/CheckoutForm'
import { Button } from '@/components/atoms/Button'
import { useCart } from '@/context/CartContext'
import { cartTotal } from '@/types/cart'

export function CheckoutTemplate() {
  const [orderId, setOrderId] = useState<string | null>(null)
  const { cart } = useCart()
  const total = cartTotal(cart)

  if (cart.items.length === 0 && !orderId) {
    return (
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-20 flex-1 flex flex-col items-center justify-center gap-6 text-center">
        <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center">
          <svg className="w-10 h-10 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-200 mb-2">Tu carrito está vacío</h1>
          <p className="text-gray-500">Agrega algunos videojuegos antes de continuar al checkout.</p>
        </div>
        <Link href="/catalog">
          <Button size="lg">Ir al catálogo</Button>
        </Link>
      </main>
    )
  }

  if (orderId) {
    return (
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-20 flex-1 flex flex-col items-center justify-center gap-6 text-center">
        {/* Success animation */}
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center shadow-2xl shadow-violet-900/50 animate-bounce">
            <svg className="w-12 h-12 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
          {/* Confetti dots */}
          {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-6', 'bottom-0 right-6', '-top-2 left-10', '-top-2 right-10'].map((pos, i) => (
            <div
              key={i}
              className={`absolute ${pos} w-3 h-3 rounded-full animate-ping`}
              style={{
                backgroundColor: i % 2 === 0 ? '#6D28FF' : '#00F5FF',
                animationDelay: `${i * 0.15}s`,
                animationDuration: '1.5s',
              }}
            />
          ))}
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-100 mb-2">¡Compra completada! 🎮</h1>
          <p className="text-gray-400 max-w-md">
            Tu pedido ha sido procesado exitosamente. En breve recibirás las instrucciones de descarga.
          </p>
        </div>

        {/* Order details */}
        <div className="w-full rounded-2xl bg-[#161618] border border-white/5 p-5 flex flex-col gap-3 text-left">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Número de orden</span>
            <span className="font-mono font-semibold text-violet-400">{orderId}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Total cobrado</span>
            <span className="font-bold text-cyan-400">${total.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Estado</span>
            <span className="flex items-center gap-1.5 text-green-400">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              Confirmado
            </span>
          </div>
        </div>

        <Link href="/catalog">
          <Button variant="secondary" size="lg">
            Seguir comprando
          </Button>
        </Link>
      </main>
    )
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex-1">
      <div className="grid lg:grid-cols-[1fr_380px] gap-10 xl:gap-16">
        {/* Form */}
        <div className="rounded-2xl bg-[#161618] border border-white/5 p-6 sm:p-8">
          <CheckoutForm onSuccess={(id) => setOrderId(id)} />
        </div>

        {/* Order summary sidebar */}
        <aside className="flex flex-col gap-4">
          <div className="rounded-2xl bg-[#161618] border border-white/5 p-5 sticky top-24">
            <h2 className="font-semibold text-gray-200 mb-4">Resumen del pedido</h2>
            <div className="flex flex-col gap-3 mb-4">
              {cart.items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center gap-3 text-sm">
                  <div className="relative w-10 h-14 flex-shrink-0 rounded-lg overflow-hidden bg-[#1E1E22]">
                    <img
                      src={product.coverImage}
                      alt={product.name}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-300 truncate font-medium">{product.name}</p>
                    <p className="text-gray-600 text-xs">Qty: {quantity}</p>
                  </div>
                  <p className="text-gray-300 font-medium">${(product.price * quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-white/5 pt-4 flex items-center justify-between">
              <span className="text-sm text-gray-400">Total</span>
              <span className="text-xl font-bold text-cyan-400">${total.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}
