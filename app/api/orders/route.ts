import { NextResponse } from "next/server"
import { getOrders, createOrder } from "@/lib/orders"
import { requireAuth } from "@/lib/auth"

export async function GET(request: Request) {
  const authResult = await requireAuth(request, "servant") // Example: only servants and above can view orders
  if (!authResult.authorized) {
    return authResult.response
  }

  try {
    const orders = await getOrders()
    return NextResponse.json(orders)
  } catch (error) {
    console.error("Error fetching orders:", error)
    return NextResponse.json({ message: "Failed to fetch orders" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  // Orders can be created by guests (no auth required for this endpoint)
  try {
    const newOrderData = await request.json()
    const order = await createOrder(newOrderData)
    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error("Error creating order:", error)
    return NextResponse.json({ message: "Failed to create order" }, { status: 500 })
  }
}
