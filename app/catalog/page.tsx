import type { Metadata } from 'next'
import { CatalogTemplate } from '@/components/templates/CatalogTemplate'
import { products } from '@/lib/data/products'

export const metadata: Metadata = {
  title: 'Catálogo de Videojuegos',
  description: 'Explora nuestra selección de videojuegos para PS5, Xbox, PC y Nintendo Switch.',
}

export default function CatalogPage() {
  return <CatalogTemplate products={products} />
}
