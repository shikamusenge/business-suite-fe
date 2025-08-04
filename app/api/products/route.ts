import { NextResponse } from "next/server"
import { getProducts, createProduct } from "@/lib/products"
import { requireAuth } from "@/lib/auth"

export async function GET(request: Request) {
  const authResult = await requireAuth(request, "admin") // Only admins can view products
  if (!authResult.authorized) {
    return authResult.response
  }

  try {
    const products = await getProducts()
    return NextResponse.json(products)
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json({ message: "Failed to fetch products" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  const authResult = await requireAuth(request, "admin") // Only admins can create products
  if (!authResult.authorized) {
    return authResult.response
  }

  try {
    const newProductData = await request.json()
    const product = await createProduct(newProductData)
    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error("Error creating product:", error)
    return NextResponse.json({ message: "Failed to create product" }, { status: 500 })
  }
}
