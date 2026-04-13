// ─────────────────────────────────────────────
// Template — CatalogTemplate
// ─────────────────────────────────────────────

import { ProductGrid } from '@/components/organisms/ProductGrid'
import type { Product } from '@/types/product'

interface CatalogTemplateProps {
  products: Product[]
}

export function CatalogTemplate({ products }: CatalogTemplateProps) {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex-1">
      {/* Hero section */}
      <div className="mb-12 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-medium mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          Catálogo 2024
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-100 tracking-tight mb-4">
          Los mejores{' '}
          <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            videojuegos
          </span>
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto text-lg">
          Descubre nuestra selección de títulos para PS5, Xbox, PC y Nintendo Switch.
        </p>
      </div>

      <ProductGrid products={products} />
    </main>
  )
}
