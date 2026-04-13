'use client'

// ─────────────────────────────────────────────
// Organism — ProductGrid
// Responsive grid + platform filter tabs
// ─────────────────────────────────────────────

import { useState } from 'react'
import { ProductCard } from '@/components/molecules/ProductCard'
import type { Product, Platform } from '@/types/product'

type Filter = 'All' | Platform

const FILTERS: Filter[] = ['All', 'PS5', 'Xbox', 'PC', 'Switch']

interface ProductGridProps {
  products: Product[]
}

export function ProductGrid({ products }: ProductGridProps) {
  const [activeFilter, setActiveFilter] = useState<Filter>('All')

  const filtered = activeFilter === 'All'
    ? products
    : products.filter((p) => p.platform === activeFilter)

  return (
    <section>
      {/* Filter tabs */}
      <div className="flex items-center gap-2 flex-wrap mb-8">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={[
              'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
              activeFilter === filter
                ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/40'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-gray-200 border border-white/5',
            ].join(' ')}
          >
            {filter === 'All' ? 'Todos' : filter}
            {filter !== 'All' && (
              <span className="ml-1.5 text-xs opacity-60">
                ({products.filter((p) => p.platform === filter).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 py-20">No hay juegos para esta plataforma.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}
