// lib/products.ts
import type { Product } from "@/types/product"

// Mock database for products
let products: Product[] = [
  {
    id: "prod_1",
    name: "Luxury Bedding Set",
    description: "High-quality cotton bedding for king-size beds.",
    price: 120.0,
    stock: 50,
    category: "Linens",
    supplier: "Textile Co.",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "prod_2",
    name: "Mini Bar Assortment",
    description: "Variety of snacks and beverages for guest rooms.",
    price: 15.0,
    stock: 200,
    category: "Food & Beverage",
    supplier: "Snack Distributors",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "prod_3",
    name: "Bathroom Amenities Kit",
    description: "Shampoo, conditioner, soap, and lotion set.",
    price: 8.0,
    stock: 300,
    category: "Amenities",
    supplier: "Hygiene Supplies Inc.",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "prod_4",
    name: "Coffee Machine (Room)",
    description: "Single-serve coffee machine for in-room use.",
    price: 75.0,
    stock: 30,
    category: "Appliances",
    supplier: "Coffee Tech",
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "prod_5",
    name: "Cleaning Supplies Kit",
    description: "Basic cleaning agents and tools for housekeeping.",
    price: 40.0,
    stock: 100,
    category: "Housekeeping",
    supplier: "Clean Solutions",
    lastUpdated: new Date().toISOString(),
  },
]

export async function getProducts(): Promise<Product[]> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 500))
  return products
}

export async function getProductById(id: string): Promise<Product | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return products.find((p) => p.id === id)
}

export async function createProduct(newProduct: Omit<Product, "id" | "lastUpdated">): Promise<Product> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  const product: Product = {
    id: `prod_${Date.now()}`, // Simple unique ID
    lastUpdated: new Date().toISOString(),
    ...newProduct,
  }
  products.push(product)
  return product
}

export async function updateProduct(id: string, updatedFields: Partial<Product>): Promise<Product | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  const index = products.findIndex((p) => p.id === id)
  if (index > -1) {
    products[index] = { ...products[index], ...updatedFields, lastUpdated: new Date().toISOString() }
    return products[index]
  }
  return undefined
}

export async function deleteProduct(id: string): Promise<boolean> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  const initialLength = products.length
  products = products.filter((p) => p.id !== id)
  return products.length < initialLength
}

export async function importProductsFromExcel(data: any[]): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  const imported: Product[] = data.map((item) => ({
    id: `prod_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    name: item.name || "Unnamed Product",
    description: item.description || "",
    price: Number.parseFloat(item.price) || 0,
    stock: Number.parseInt(item.stock) || 0,
    category: item.category || "Uncategorized",
    supplier: item.supplier || "Unknown",
    lastUpdated: new Date().toISOString(),
  }))
  products.push(...imported)
  return imported
}
