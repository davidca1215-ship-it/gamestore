'use client'

// ─────────────────────────────────────────────
// Organism — Header
// Logo + nav + cart icon with item count badge
// ─────────────────────────────────────────────

import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { cartItemCount } from '@/types/cart'

export function Header() {
  const { cart, openCart } = useCart()
  const count = cartItemCount(cart)

  return (
    <header className="sticky top-0 z-40 bg-[#0D0D0F]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/catalog" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17 4H7C5.9 4 5 4.9 5 6v12c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-8H9V7h6v3z" />
            </svg>
          </div>
          <span className="font-bold text-lg text-gray-100 group-hover:text-violet-300 transition-colors tracking-tight">
            Game<span className="text-violet-400">Store</span>
          </span>
        </Link>

        {/* Nav */}
        <nav className="hidden sm:flex items-center gap-6">
          <Link
            href="/catalog"
            className="text-sm text-gray-400 hover:text-gray-100 transition-colors"
          >
            Catálogo
          </Link>
        </nav>

        {/* Cart button */}
        <button
          onClick={openCart}
          className="relative flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-violet-600/20 border border-white/10 hover:border-violet-500/40 transition-all duration-200 text-gray-300 hover:text-gray-100"
          aria-label={`Abrir carrito (${count} items)`}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <span className="text-sm font-medium hidden sm:block">Carrito</span>
          {count > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 rounded-full bg-violet-600 text-white text-xs font-bold flex items-center justify-center px-1 animate-pulse">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
