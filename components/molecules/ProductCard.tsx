'use client'

// ─────────────────────────────────────────────
// Molecule — ProductCard
// Shows product cover, metadata, and add-to-cart action
// ─────────────────────────────────────────────

import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { useAnalytics } from '@/hooks/useAnalytics'
import { PlatformBadge } from '@/components/atoms/Badge'
import { PriceTag } from '@/components/atoms/PriceTag'
import { Rating } from '@/components/atoms/Rating'
import { Button } from '@/components/atoms/Button'
import type { Product } from '@/types/product'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, openCart } = useCart()
  const { trackAddToCart } = useAnalytics()

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault()
    addToCart(product, 1)
    trackAddToCart(product, 1)
    openCart()
  }

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#161618] border border-white/5 hover:border-violet-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-violet-900/20 hover:-translate-y-1"
    >
      {/* Cover image */}
      <div className="relative overflow-hidden aspect-[5/7] bg-[#1E1E22]">
        <Image
          src={product.coverImage}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#161618] via-transparent to-transparent opacity-60" />

        {/* Platform badge — top left */}
        <div className="absolute top-3 left-3">
          <PlatformBadge platform={product.platform} />
        </div>

        {/* Discount badge — top right */}
        {product.originalPrice && (
          <div className="absolute top-3 right-3">
            <span className="text-xs font-bold bg-cyan-500 text-black px-2 py-0.5 rounded-full">
              -{Math.round((1 - product.price / product.originalPrice) * 100)}%
            </span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-col gap-3 p-4 flex-1">
        <div className="flex flex-col gap-1">
          <p className="text-xs text-gray-500">{product.developer}</p>
          <h3 className="font-semibold text-gray-100 line-clamp-2 text-sm leading-snug group-hover:text-violet-300 transition-colors">
            {product.name}
          </h3>
        </div>

        <Rating value={product.rating} size="sm" />

        <div className="mt-auto flex items-center justify-between gap-2">
          <PriceTag price={product.price} originalPrice={product.originalPrice} size="sm" />
          <Button
            size="sm"
            onClick={handleAddToCart}
            aria-label={`Añadir ${product.name} al carrito`}
          >
            + Añadir
          </Button>
        </div>
      </div>
    </Link>
  )
}
