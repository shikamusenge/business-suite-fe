import { NextResponse } from "next/server"
import * as XLSX from "xlsx"

export async function GET() {
  // Define the headers for the Excel template
  const headers = ["name", "description", "price", "stock", "category", "supplier"]

  // Create a new workbook and a worksheet
  const ws = XLSX.utils.aoa_to_sheet([headers])
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, "Product Template")

  // Generate a buffer from the workbook
  const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" })

  // Convert the buffer to a Blob
  const blob = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  })

  // Create a response with the Blob
  const response = new NextResponse(blob)

  // Set the appropriate headers for file download
  response.headers.set("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
  response.headers.set("Content-Disposition", "attachment; filename=product_template.xlsx")

  return response
}
