"use client"

import { useEffect, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Loader2, Download } from "lucide-react"
import { toast } from "sonner"

interface QrCodeDisplayProps {
  tableId: string
}

export function QrCodeDisplay({ tableId }: QrCodeDisplayProps) {
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null)

  const { data, isLoading, error } = useQuery<Blob>({
    queryKey: ["qrCode", tableId],
    queryFn: async () => {
      const response = await fetch(`/api/qr-code/${tableId}`)
      if (!response.ok) {
        throw new Error("Failed to fetch QR code")
      }
      return response.blob()
    },
    enabled: !!tableId,
    staleTime: Number.POSITIVE_INFINITY, // QR codes for tables don't change often
  })

  useEffect(() => {
    if (data) {
      const url = URL.createObjectURL(data)
      setQrCodeUrl(url)
      return () => URL.revokeObjectURL(url) // Clean up URL object
    }
  }, [data])

  const handleDownload = () => {
    if (qrCodeUrl) {
      const link = document.createElement("a")
      link.href = qrCodeUrl
      link.download = `table-${tableId}-qrcode.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      toast.success("QR Code downloaded!")
    } else {
      toast.error("QR Code not available for download.")
    }
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-48 w-48 border rounded-md">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        <p className="text-sm text-gray-500 mt-2">Generating QR Code...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-48 w-48 border rounded-md text-red-500 text-center p-2">
        <p className="text-sm">Error generating QR code: {error.message}</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      {qrCodeUrl ? (
        <img
          src={qrCodeUrl || "/placeholder.svg"}
          alt={`QR Code for Table ${tableId}`}
          className="w-48 h-48 border rounded-md"
        />
      ) : (
        <div className="flex flex-col items-center justify-center h-48 w-48 border rounded-md bg-gray-100 text-gray-400">
          No QR Code
        </div>
      )}
      <Button onClick={handleDownload} disabled={!qrCodeUrl} className="w-full">
        <Download className="mr-2 h-4 w-4" /> Download QR Code
      </Button>
    </div>
  )
}
