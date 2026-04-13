'use client'

// ─────────────────────────────────────────────
// Template — ProductDetailTemplate
// Full product detail layout
// ─────────────────────────────────────────────

import { useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { useAnalytics } from '@/hooks/useAnalytics'
import { PlatformBadge, TagBadge } from '@/components/atoms/Badge'
import { PriceTag } from '@/components/atoms/PriceTag'
import { Rating } from '@/components/atoms/Rating'
import { Button } from '@/components/atoms/Button'
import type { Product } from '@/types/product'

interface ProductDetailTemplateProps {
  product: Product
}

export function ProductDetailTemplate({ product }: ProductDetailTemplateProps) {
  const { addToCart, openCart } = useCart()
  const { trackViewItem, trackAddToCart } = useAnalytics()

  // Track view_item on mount
  useEffect(() => {
    trackViewItem(product)
  }, [product, trackViewItem])

  function handleAddToCart() {
    addToCart(product, 1)
    trackAddToCart(product, 1)
    openCart()
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex-1">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-gray-600" aria-label="Navegación">
        <ol className="flex items-center gap-2">
          <li><Link href="/catalog" className="hover:text-gray-400 transition-colors">Catálogo</Link></li>
          <li>/</li>
          <li className="text-gray-400 truncate">{product.name}</li>
        </ol>
      </nav>

      <div className="grid lg:grid-cols-[360px_1fr] gap-10 xl:gap-16">
        {/* Cover image */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-[5/7] rounded-2xl overflow-hidden bg-[#1E1E22] shadow-2xl shadow-black/50">
            <Image
              src={product.coverImage}
              alt={product.name}
              fill
              sizes="360px"
              priority
              className="object-cover"
            />
          </div>
        </div>

        {/* Product info */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <PlatformBadge platform={product.platform} />
              <span className="text-xs text-gray-600 bg-white/5 px-2.5 py-0.5 rounded-full">
                {product.genre}
              </span>
              <span className="text-xs text-gray-600 bg-white/5 px-2.5 py-0.5 rounded-full">
                {product.releaseYear}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-100 leading-tight tracking-tight">
              {product.name}
            </h1>
            <p className="text-gray-500">{product.developer}</p>
            <Rating value={product.rating} size="md" />
          </div>

          {/* Description */}
          <div className="rounded-2xl bg-white/3 border border-white/5 p-5">
            <p className="text-gray-400 leading-relaxed">{product.longDescription}</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <TagBadge key={tag} label={tag} />
            ))}
          </div>

          {/* Price + CTA */}
          <div className="flex flex-col gap-4 pt-2">
            <PriceTag price={product.price} originalPrice={product.originalPrice} size="lg" />
            <div className="flex gap-3 flex-wrap">
              <Button size="lg" onClick={handleAddToCart}>
                🛒 Añadir al carrito
              </Button>
              <Button size="lg" variant="secondary" onClick={() => { handleAddToCart() }}>
                Comprar ahora
              </Button>
            </div>
            <p className="text-xs text-gray-600">
              ✓ Descarga digital inmediata &nbsp;·&nbsp; ✓ Pago seguro &nbsp;·&nbsp; ✓ Devoluciones en 14 días
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
