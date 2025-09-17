"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { FormStep } from "./form-builder"
import { Check, Circle, Lock } from "lucide-react"

interface MultiStepNavigatorProps {
  steps: FormStep[]
  currentStep: number
  completedSteps: number[]
  onStepChange: (stepIndex: number) => void
  allowNavigation?: boolean
}

export function MultiStepNavigator({
  steps,
  currentStep,
  completedSteps,
  onStepChange,
  allowNavigation = true,
}: MultiStepNavigatorProps) {
  const getStepStatus = (index: number) => {
    if (completedSteps.includes(index)) return "completed"
    if (index === currentStep) return "current"
    if (index < currentStep) return "available"
    return "locked"
  }

  const getStepIcon = (index: number) => {
    const status = getStepStatus(index)

    switch (status) {
      case "completed":
        return <Check className="w-4 h-4" />
      case "current":
        return <Circle className="w-4 h-4 fill-current" />
      case "locked":
        return <Lock className="w-4 h-4" />
      default:
        return <Circle className="w-4 h-4" />
    }
  }

  const getStepVariant = (index: number) => {
    const status = getStepStatus(index)

    switch (status) {
      case "completed":
        return "default"
      case "current":
        return "default"
      default:
        return "outline"
    }
  }

  const canNavigateToStep = (index: number) => {
    if (!allowNavigation) return false
    return completedSteps.includes(index) || index <= currentStep
  }

  return (
    <div className="flex items-center justify-center space-x-2 p-4 bg-card border-b border-border">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          <Button
            variant={getStepVariant(index)}
            size="sm"
            className="flex items-center gap-2"
            onClick={() => canNavigateToStep(index) && onStepChange(index)}
            disabled={!canNavigateToStep(index)}
          >
            {getStepIcon(index)}
            <span className="hidden sm:inline">{step.title}</span>
            <span className="sm:hidden">{index + 1}</span>
            <Badge variant="secondary" className="ml-1 text-xs">
              {step.fields.length}
            </Badge>
          </Button>

          {index < steps.length - 1 && <div className="w-8 h-px bg-border mx-2" />}
        </div>
      ))}
    </div>
  )
}
