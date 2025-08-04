import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { CheckCircle } from "lucide-react"

interface LogoutSuccessProps {
  isOpen: boolean
  onClose: () => void
}

export function LogoutSuccess({ isOpen, onClose }: LogoutSuccessProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] text-center">
        <DialogHeader>
          <DialogTitle className="text-green-600 flex items-center justify-center gap-2">
            <CheckCircle className="h-6 w-6" /> Logout Successful!
          </DialogTitle>
          <DialogDescription>You have been successfully logged out. Redirecting...</DialogDescription>
        </DialogHeader>
        {/* No footer needed as it auto-redirects */}
      </DialogContent>
    </Dialog>
  )
}
