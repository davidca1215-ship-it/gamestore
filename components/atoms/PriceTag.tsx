// ─────────────────────────────────────────────
// Atom — PriceTag
// ─────────────────────────────────────────────

interface PriceTagProps {
  price: number
  originalPrice?: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = {
  sm: { current: 'text-base', original: 'text-xs', badge: 'text-xs px-1.5 py-0.5' },
  md: { current: 'text-xl', original: 'text-sm', badge: 'text-xs px-2 py-0.5' },
  lg: { current: 'text-3xl', original: 'text-base', badge: 'text-sm px-2.5 py-1' },
}

function formatUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

export function PriceTag({ price, originalPrice, size = 'md', className = '' }: PriceTagProps) {
  const s = sizeMap[size]
  const hasDiscount = originalPrice !== undefined && originalPrice > price
  const discountPct = hasDiscount
    ? Math.round((1 - price / originalPrice!) * 100)
    : 0

  return (
    <div className={`flex items-center gap-2 flex-wrap ${className}`}>
      <span className={`font-bold text-cyan-400 ${s.current}`}>
        {formatUSD(price)}
      </span>
      {hasDiscount && (
        <>
          <span className={`line-through text-gray-500 ${s.original}`}>
            {formatUSD(originalPrice!)}
          </span>
          <span
            className={`rounded font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 ${s.badge}`}
          >
            -{discountPct}%
          </span>
        </>
      )}
    </div>
  )
}
