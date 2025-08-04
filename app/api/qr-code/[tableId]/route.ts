import { NextResponse } from "next/server"
import QRCode from "qrcode"

export async function GET(request: Request, { params }: { params: { tableId: string } }) {
  const { tableId } = params

  if (!tableId) {
    return NextResponse.json({ message: "Table ID is required" }, { status: 400 })
  }

  try {
    // Construct the URL that the QR code will point to
    // This should be the public URL of your application's table menu page
    const baseUrl = process.env.NEXT_PUBLIC_VERCEL_URL || "http://localhost:3000"
    const qrDataUrl = `${baseUrl}/table/${tableId}`

    // Generate QR code as a PNG data URL
    const qrCodeImageBuffer = await QRCode.toBuffer(qrDataUrl, {
      type: "png",
      errorCorrectionLevel: "H",
      width: 256, // Adjust size as needed
      margin: 1,
    })

    // Return the image buffer as a response
    return new NextResponse(qrCodeImageBuffer, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=31536000, immutable", // Cache QR codes aggressively
      },
    })
  } catch (error) {
    console.error(`Error generating QR code for table ${tableId}:`, error)
    return NextResponse.json({ message: "Failed to generate QR code" }, { status: 500 })
  }
}
