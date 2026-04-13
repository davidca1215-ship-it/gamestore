// ─────────────────────────────────────────────
// Atom — Badge (Platform badge)
// ─────────────────────────────────────────────

import type { Platform } from '@/types/product'

interface BadgeProps {
  platform: Platform
  className?: string
}

const platformStyles: Record<Platform, { bg: string; text: string; label: string }> = {
  PS5:    { bg: 'bg-blue-900/60',   text: 'text-blue-300',   label: 'PS5' },
  Xbox:   { bg: 'bg-green-900/60',  text: 'text-green-300',  label: 'Xbox' },
  PC:     { bg: 'bg-orange-900/60', text: 'text-orange-300', label: 'PC' },
  Switch: { bg: 'bg-red-900/60',    text: 'text-red-300',    label: 'Switch' },
}

export function PlatformBadge({ platform, className = '' }: BadgeProps) {
  const { bg, text, label } = platformStyles[platform]
  return (
    <span
      className={[
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
        'border border-white/10 backdrop-blur-sm',
        bg, text, className,
      ].join(' ')}
    >
      {label}
    </span>
  )
}

// ─── Generic tag badge ────────────────────────

interface TagBadgeProps {
  label: string
  className?: string
}

export function TagBadge({ label, className = '' }: TagBadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center px-2 py-0.5 rounded text-xs',
        'bg-white/5 text-gray-400 border border-white/5',
        className,
      ].join(' ')}
    >
      {label}
    </span>
  )
}
