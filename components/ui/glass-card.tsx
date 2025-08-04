import type React from "react"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"

interface GlassCardProps extends React.ComponentProps<typeof Card> {
  children: React.ReactNode
  className?: string
}

export function GlassCard({ children, className, ...props }: GlassCardProps) {
  return (
    <Card
      className={cn(
        "relative z-10 bg-white/30 dark:bg-gray-800/30 backdrop-blur-lg shadow-lg border border-white/50 dark:border-gray-700/50",
        className,
      )}
      {...props}
    >
      {children}
    </Card>
  )
}
