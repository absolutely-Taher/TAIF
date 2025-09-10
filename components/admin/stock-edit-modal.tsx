"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle } from "lucide-react"

interface StockEditModalProps {
  item: {
    category: string
    color: string
    sizes: Record<string, number>
  } | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (sizes: Record<string, number>) => void
}

export function StockEditModal({ item, open, onOpenChange, onSave }: StockEditModalProps) {
  const [sizes, setSizes] = useState<Record<string, number>>({})

  useEffect(() => {
    if (item) {
      setSizes(item.sizes)
    }
  }, [item])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(sizes)
  }

  const updateSize = (size: string, quantity: number) => {
    setSizes((prev) => ({
      ...prev,
      [size]: Math.max(0, quantity),
    }))
  }

  const getStockStatus = (quantity: number) => {
    if (quantity <= 5) return { label: "نفد", color: "bg-red-100 text-red-800 border-red-200" }
    if (quantity <= 10) return { label: "قليل", color: "bg-orange-100 text-orange-800 border-orange-200" }
    if (quantity <= 20) return { label: "متوسط", color: "bg-yellow-100 text-yellow-800 border-yellow-200" }
    return { label: "متوفر", color: "bg-green-100 text-green-800 border-green-200" }
  }

  if (!item) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>تعديل المخزون</DialogTitle>
          <DialogDescription>
            تعديل كميات المخزون لـ {item.color} - {item.category}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(sizes).map(([size, quantity]) => {
              const status = getStockStatus(quantity)
              return (
                <div key={size} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor={size} className="font-medium">
                      {size}
                    </Label>
                    <Badge className={status.color}>{status.label}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => updateSize(size, quantity - 1)}
                      disabled={quantity <= 0}
                    >
                      -
                    </Button>
                    <Input
                      id={size}
                      type="number"
                      value={quantity}
                      onChange={(e) => updateSize(size, Number(e.target.value))}
                      className="text-center"
                      min="0"
                    />
                    <Button type="button" variant="outline" size="sm" onClick={() => updateSize(size, quantity + 1)}>
                      +
                    </Button>
                  </div>
                  {quantity <= 10 && (
                    <div className="flex items-center gap-1 text-orange-600 text-xs">
                      <AlertTriangle className="h-3 w-3" />
                      <span>مخزون قليل</span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="flex items-center gap-3 pt-4 border-t">
            <Button type="submit" className="flex-1">
              حفظ التغييرات
            </Button>
            <Button
              type="button"
              variant="outline"
              className="flex-1 bg-transparent"
              onClick={() => onOpenChange(false)}
            >
              إلغاء
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
