import { NextResponse } from "next/server"
import { getTables, createTable } from "@/lib/tables"
import { requireAuth } from "@/lib/auth"

export async function GET(request: Request) {
  const authResult = await requireAuth(request, "admin") // Only admins can view tables
  if (!authResult.authorized) {
    return authResult.response
  }

  try {
    const tables = await getTables()
    return NextResponse.json(tables)
  } catch (error) {
    console.error("Error fetching tables:", error)
    return NextResponse.json({ message: "Failed to fetch tables" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  const authResult = await requireAuth(request, "admin") // Only admins can create tables
  if (!authResult.authorized) {
    return authResult.response
  }

  try {
    const { name } = await request.json()
    if (!name) {
      return NextResponse.json({ message: "Table name is required" }, { status: 400 })
    }
    const table = await createTable(name)
    return NextResponse.json(table, { status: 201 })
  } catch (error) {
    console.error("Error creating table:", error)
    return NextResponse.json({ message: "Failed to create table" }, { status: 500 })
  }
}
