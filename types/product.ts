export type Category = "bags" | "shoes"
export type ProductVariant = { id: string; name: string; hex: string; stock: number; images: string[] }
export type Product = { id: string; slug: string; name: string; description: string; category: Category; images: string[]; price: number; oldPrice?: number; isNew: boolean; isBestSeller: boolean; isFeatured: boolean; variants?: ProductVariant[]; stock: number; createdAt: string }
export type CartLine = { productId: string; quantity: number; variantId?: string }
export type OrderDetails = { reference: string; name: string; phone: string; address: string; total: number }
