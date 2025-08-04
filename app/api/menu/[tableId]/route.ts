import { NextResponse } from "next/server"
import { getMenuItemsByTableId } from "@/lib/menu"

export async function GET(request: Request, { params }: { params: { tableId: string } }) {
  const { tableId } = params

  if (!tableId) {
    return NextResponse.json({ message: "Table ID is required" }, { status: 400 })
  }

  try {
    const menuItems = await getMenuItemsByTableId(tableId)
    return NextResponse.json(menuItems)
  } catch (error) {
    console.error(`Error fetching menu for table ${tableId}:`, error)
    return NextResponse.json({ message: "Failed to fetch menu items" }, { status: 500 })
  }
}
