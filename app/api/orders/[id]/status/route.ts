import { NextResponse } from "next/server"
import { updateOrderStatus } from "@/lib/orders"
import { requireAuth } from "@/lib/auth"

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const authResult = await requireAuth(request, "servant") // Example: only servants and above can update order status
  if (!authResult.authorized) {
    return authResult.response
  }

  const { id } = params
  try {
    const { status } = await request.json()
    if (!status) {
      return NextResponse.json({ message: "Status is required" }, { status: 400 })
    }

    const updatedOrder = await updateOrderStatus(id, status)
    if (!updatedOrder) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 })
    }
    return NextResponse.json(updatedOrder)
  } catch (error) {
    console.error(`Error updating order ${id} status:`, error)
    return NextResponse.json({ message: "Failed to update order status" }, { status: 500 })
  }
}
