// ─────────────────────────────────────────────
// Domain types — Product
// ─────────────────────────────────────────────

export type Platform = 'PS5' | 'Xbox' | 'PC' | 'Switch'

export type Genre =
  | 'RPG'
  | 'Action'
  | 'Sports'
  | 'Strategy'
  | 'Adventure'
  | 'FPS'
  | 'Racing'
  | 'Horror'

export interface Product {
  id: string
  slug: string
  name: string
  developer: string
  genre: Genre
  platform: Platform
  price: number
  originalPrice?: number
  rating: number        // 1.0 – 5.0
  coverImage: string
  description: string
  longDescription: string
  tags: string[]
  releaseYear: number
}
