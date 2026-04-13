'use client'

// ─────────────────────────────────────────────
// Molecule — CartItemRow
// Displays a single item in the cart sidebar
// ─────────────────────────────────────────────

import Image from 'next/image'
import { useCart } from '@/context/CartContext'
import type { CartItem } from '@/types/cart'

interface CartItemRowProps {
  item: CartItem
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { removeFromCart, updateQuantity } = useCart()
  const { product, quantity } = item

  return (
    <div className="flex gap-3 py-4 border-b border-white/5 last:border-0 group">
      {/* Thumbnail */}
      <div className="relative w-14 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-[#1E1E22]">
        <Image
          src={product.coverImage}
          alt={product.name}
          fill
          sizes="56px"
          className="object-cover"
        />
      </div>

      {/* Info */}
      <div className="flex flex-col gap-2 flex-1 min-w-0">
        <p className="text-xs text-gray-500 truncate">{product.developer}</p>
        <p className="text-sm font-medium text-gray-100 line-clamp-2 leading-snug">
          {product.name}
        </p>
        <p className="text-sm font-bold text-cyan-400">
          ${(product.price * quantity).toFixed(2)}
        </p>

        {/* Quantity controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (quantity <= 1) removeFromCart(product.id)
              else updateQuantity(product.id, quantity - 1)
            }}
            className="w-6 h-6 rounded-md bg-white/5 hover:bg-violet-600/40 text-gray-300 hover:text-white transition-colors flex items-center justify-center text-sm font-bold"
            aria-label="Reducir cantidad"
          >
            −
          </button>
          <span className="text-sm text-gray-200 w-4 text-center">{quantity}</span>
          <button
            onClick={() => updateQuantity(product.id, quantity + 1)}
            className="w-6 h-6 rounded-md bg-white/5 hover:bg-violet-600/40 text-gray-300 hover:text-white transition-colors flex items-center justify-center text-sm font-bold"
            aria-label="Aumentar cantidad"
          >
            +
          </button>

          <button
            onClick={() => removeFromCart(product.id)}
            className="ml-auto text-gray-600 hover:text-red-400 transition-colors"
            aria-label={`Eliminar ${product.name} del carrito`}
          >
            <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
