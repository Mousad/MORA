"use client"

import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react"
import type { CartLine } from "@/types/product"

type CartContextValue = {
  cart: CartLine[]
  setCart: Dispatch<SetStateAction<CartLine[]>>
}

const CartContext = createContext<CartContextValue | null>(null)

function readCart(): CartLine[] {
  try {
    const stored = localStorage.getItem("mora-cart")
    const parsed: unknown = stored ? JSON.parse(stored) : []
    return Array.isArray(parsed) ? parsed as CartLine[] : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setCart(readCart())
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      localStorage.setItem("mora-cart", JSON.stringify(cart))
    } catch {
      // Keep cart actions available for this session when storage is unavailable.
    }
  }, [cart, ready])

  return <CartContext.Provider value={{ cart, setCart }}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used within CartProvider")
  return context
}
