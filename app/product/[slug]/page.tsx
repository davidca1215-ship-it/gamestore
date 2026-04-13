import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductDetailTemplate } from '@/components/templates/ProductDetailTemplate'
import { products, getProductBySlug } from '@/lib/data/products'

interface Props {
  params: Promise<{ slug: string }>
}

// ─── Static params generation ─────────────────
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

// ─── Dynamic metadata ─────────────────────────
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return { title: 'Producto no encontrado' }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | GameStore`,
      description: product.description,
      images: [{ url: product.coverImage, alt: product.name }],
    },
  }
}

// ─── Page ─────────────────────────────────────
export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  return <ProductDetailTemplate product={product} />
}
