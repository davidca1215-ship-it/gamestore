'use client'

// ─────────────────────────────────────────────
// CartContext — Global cart state with localStorage persistence
// ─────────────────────────────────────────────

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import type { Cart, CartItem } from '@/types/cart'
import type { Product } from '@/types/product'

// ─── State & Actions ──────────────────────────

type CartAction =
  | { type: 'ADD'; product: Product; quantity: number }
  | { type: 'REMOVE'; productId: string }
  | { type: 'UPDATE_QTY'; productId: string; quantity: number }
  | { type: 'CLEAR' }
  | { type: 'HYDRATE'; cart: Cart }

function cartReducer(state: Cart, action: CartAction): Cart {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find(
        (i) => i.product.id === action.product.id,
      )
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.product.id === action.product.id
              ? { ...i, quantity: i.quantity + action.quantity }
              : i,
          ),
        }
      }
      return {
        items: [...state.items, { product: action.product, quantity: action.quantity }],
      }
    }
    case 'REMOVE':
      return { items: state.items.filter((i) => i.product.id !== action.productId) }
    case 'UPDATE_QTY':
      return {
        items: state.items.map((i) =>
          i.product.id === action.productId
            ? { ...i, quantity: Math.max(1, action.quantity) }
            : i,
        ),
      }
    case 'CLEAR':
      return { items: [] }
    case 'HYDRATE':
      return action.cart
    default:
      return state
  }
}

// ─── Context ──────────────────────────────────

interface CartContextValue {
  cart: Cart
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

const STORAGE_KEY = 'gamestore_cart'
const INITIAL_CART: Cart = { items: [] }

// ─── Provider ─────────────────────────────────

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, INITIAL_CART)
  const [isOpen, setIsOpen] = useState(false)

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored) as Cart
        dispatch({ type: 'HYDRATE', cart: parsed })
      }
    } catch {
      // Storage unavailable — proceed with empty cart
    }
  }, [])

  // Persist to localStorage on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    } catch {
      // Storage unavailable — ignore
    }
  }, [cart])

  const addToCart = (product: Product, quantity = 1) =>
    dispatch({ type: 'ADD', product, quantity })

  const removeFromCart = (productId: string) =>
    dispatch({ type: 'REMOVE', productId })

  const updateQuantity = (productId: string, quantity: number) =>
    dispatch({ type: 'UPDATE_QTY', productId, quantity })

  const clearCart = () => dispatch({ type: 'CLEAR' })

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}

// ─── Derived helpers as named exports ─────────

export function useCartItem(productId: string): CartItem | undefined {
  const { cart } = useCart()
  return cart.items.find((i) => i.product.id === productId)
}
