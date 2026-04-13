// ─────────────────────────────────────────────
// Atom — Spinner
// ─────────────────────────────────────────────

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' }

export function Spinner({ size = 'md', className = '' }: SpinnerProps) {
  return (
    <div
      role="status"
      aria-label="Cargando…"
      className={[
        'animate-spin rounded-full border-2 border-violet-500/20 border-t-violet-500',
        sizeMap[size],
        className,
      ].join(' ')}
    />
  )
}
