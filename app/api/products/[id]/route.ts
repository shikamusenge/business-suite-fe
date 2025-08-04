import { NextResponse } from "next/server"
import { getProductById, updateProduct, deleteProduct } from "@/lib/products"
import { requireAuth } from "@/lib/auth"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const authResult = await requireAuth(request, "admin")
  if (!authResult.authorized) {
    return authResult.response
  }

  const { id } = params
  try {
    const product = await getProductById(id)
    if (!product) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 })
    }
    return NextResponse.json(product)
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error)
    return NextResponse.json({ message: "Failed to fetch product" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const authResult = await requireAuth(request, "admin")
  if (!authResult.authorized) {
    return authResult.response
  }

  const { id } = params
  try {
    const updatedFields = await request.json()
    const product = await updateProduct(id, updatedFields)
    if (!product) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 })
    }
    return NextResponse.json(product)
  } catch (error) {
    console.error(`Error updating product ${id}:`, error)
    return NextResponse.json({ message: "Failed to update product" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const authResult = await requireAuth(request, "admin")
  if (!authResult.authorized) {
    return authResult.response
  }

  const { id } = params
  try {
    const success = await deleteProduct(id)
    if (!success) {
      return NextResponse.json({ message: "Product not found or could not be deleted" }, { status: 404 })
    }
    return NextResponse.json({ message: "Product deleted successfully" }, { status: 200 })
  } catch (error) {
    console.error(`Error deleting product ${id}:`, error)
    return NextResponse.json({ message: "Failed to delete product" }, { status: 500 })
  }
}
