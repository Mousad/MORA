"use client"

import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react"

type WishlistContextValue = {
  wishlist: string[]
  setWishlist: Dispatch<SetStateAction<string[]>>
}

const WishlistContext = createContext<WishlistContextValue | null>(null)

function readWishlist(): string[] {
  try {
    const stored = localStorage.getItem("mora-wishlist")
    const parsed: unknown = stored ? JSON.parse(stored) : []
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setWishlist(readWishlist())
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      localStorage.setItem("mora-wishlist", JSON.stringify(wishlist))
    } catch {
      // Keep wishlist actions available for this session when storage is unavailable.
    }
  }, [wishlist, ready])

  return <WishlistContext.Provider value={{ wishlist, setWishlist }}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) throw new Error("useWishlist must be used within WishlistProvider")
  return context
}
