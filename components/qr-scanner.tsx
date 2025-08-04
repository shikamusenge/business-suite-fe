"use client"

import { useState, useEffect } from "react"
import { QrScanner as QrScannerLib } from "@yudiel/react-qr-scanner"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { toast } from "sonner"
import { Loader2, QrCode } from "lucide-react"

interface QrScannerProps {
  onScan: (data: string) => void
  onError?: (error: Error) => void
  scanDelay?: number
}

export function QrScanner({ onScan, onError, scanDelay = 500 }: QrScannerProps) {
  const [isScanning, setIsScanning] = useState(false)
  const [hasCamera, setHasCamera] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  useEffect(() => {
    // Check for camera availability
    navigator.mediaDevices.enumerateDevices().then((devices) => {
      const videoDevices = devices.filter((device) => device.kind === "videoinput")
      setHasCamera(videoDevices.length > 0)
    })
  }, [])

  const handleScan = (result: string) => {
    if (result) {
      setIsScanning(false)
      setIsDialogOpen(false)
      onScan(result)
      toast.success("QR Code scanned successfully!")
    }
  }

  const handleError = (error: Error) => {
    console.error("QR Scanner Error:", error)
    if (onError) {
      onError(error)
    }
    toast.error(`QR Scan Error: ${error.message}`)
  }

  const handleOpenDialog = () => {
    setIsDialogOpen(true)
    setIsScanning(true)
  }

  const handleCloseDialog = () => {
    setIsDialogOpen(false)
    setIsScanning(false)
  }

  return (
    <Dialog open={isDialogOpen} onOpenChange={handleCloseDialog}>
      <DialogTrigger asChild>
        <Button onClick={handleOpenDialog} disabled={!hasCamera}>
          <QrCode className="mr-2 h-4 w-4" /> Scan QR Code
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Scan QR Code</DialogTitle>
          <DialogDescription>Point your camera at a QR code to scan it.</DialogDescription>
        </DialogHeader>
        <div className="relative w-full h-[300px] bg-gray-200 flex items-center justify-center rounded-md overflow-hidden">
          {!hasCamera && (
            <div className="text-center text-gray-500">
              <p>No camera detected or permission denied.</p>
              <p>Please ensure you have a camera and grant permission.</p>
            </div>
          )}
          {hasCamera && isScanning && (
            <QrScannerLib
              onDecode={handleScan}
              onError={handleError}
              scanDelay={scanDelay}
              containerStyle={{ width: "100%", height: "100%" }}
              videoStyle={{ objectFit: "cover" }}
            />
          )}
          {hasCamera && !isScanning && (
            <div className="text-center text-gray-500">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
              <p>Initializing camera...</p>
            </div>
          )}
        </div>
        <div className="flex justify-end pt-4">
          <Button onClick={handleCloseDialog} variant="outline">
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
