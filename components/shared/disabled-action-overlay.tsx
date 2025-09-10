"use client"

import type { ReactNode } from "react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface DisabledActionOverlayProps {
  children: ReactNode
  disabled?: boolean
  reason?: string
  className?: string
}

export function DisabledActionOverlay({
  children,
  disabled = false,
  reason = "غير متاح لحين موافقة الإدارة",
  className,
}: DisabledActionOverlayProps) {
  if (!disabled) {
    return <>{children}</>
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className={`relative ${className}`}>
            <div className="pointer-events-none opacity-50">{children}</div>
            <div className="absolute inset-0 cursor-not-allowed" />
          </div>
        </TooltipTrigger>
        <TooltipContent side="top" className="max-w-xs">
          <p className="text-sm">{reason}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
