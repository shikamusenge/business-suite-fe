import { NextResponse } from "next/server"
import { importProductsFromExcel } from "@/lib/products"
import { requireAuth } from "@/lib/auth"
import * as XLSX from "xlsx"

export async function POST(request: Request) {
  const authResult = await requireAuth(request, "admin") // Only admins can upload
  if (!authResult.authorized) {
    return authResult.response
  }

  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ message: "No file uploaded" }, { status: 400 })
    }

    const arrayBuffer = await file.arrayBuffer()
    const workbook = XLSX.read(arrayBuffer, { type: "array" })
    const sheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[sheetName]
    const json = XLSX.utils.sheet_to_json(worksheet)

    // Assuming the Excel columns match Product properties (name, description, price, stock, category, supplier)
    const importedProducts = await importProductsFromExcel(json)

    return NextResponse.json(
      { message: "Products imported successfully", count: importedProducts.length },
      { status: 200 },
    )
  } catch (error) {
    console.error("Error importing products from Excel:", error)
    return NextResponse.json({ message: "Failed to import products from Excel" }, { status: 500 })
  }
}
