import type React from "react"
import { cn } from "@/lib/utils"
import { CheckCircle2 } from "lucide-react"

interface ProgressStepsProps {
  steps: string[]
  currentStep: number
}

export function ProgressSteps({ steps, currentStep }: ProgressStepsProps) {
  return (
    <div className="flex items-center justify-between w-full">
      {steps.map((step, index) => (
        <div key={step} className="flex flex-col items-center flex-1">
          <div
            className={cn(
              "relative flex items-center justify-center w-8 h-8 rounded-full border-2",
              currentStep > index + 1
                ? "bg-green-500 border-green-500 text-white"
                : currentStep === index + 1
                  ? "bg-blue-500 border-blue-500 text-white"
                  : "bg-gray-200 border-gray-300 text-gray-500",
            )}
          >
            {currentStep > index + 1 ? <CheckCircle2 className="h-5 w-5" /> : index + 1}
          </div>
          <p
            className={cn(
              "mt-2 text-center text-sm",
              currentStep >= index + 1 ? "font-medium text-gray-800" : "text-gray-500",
            )}
          >
            {step}
          </p>
          {index < steps.length - 1 && (
            <div
              className={cn(
                "absolute h-0.5 w-[calc(100%/var(--steps)-2rem)] top-1/2 -translate-y-1/2",
                currentStep > index + 1 ? "bg-green-500" : "bg-gray-300",
              )}
              style={{ "--steps": steps.length } as React.CSSProperties}
            />
          )}
        </div>
      ))}
    </div>
  )
}
