"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

interface ProductFormModalProps {
  product: {
    id: string
    name: string
    category: string
    price: number
    image: string
    colors: string[]
    sizes: string[]
    description: string
  } | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (product: any) => void
}

const categories = ["تيشيرتات", "هوديز", "حقائب", "إكسسوارات"]
const availableColors = ["أبيض", "أسود", "أزرق", "أحمر", "أخضر", "رمادي", "كحلي", "بني"]
const availableSizes = ["XS", "S", "M", "L", "XL", "XXL"]

export function ProductFormModal({ product, open, onOpenChange, onSave }: ProductFormModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: 0,
    description: "",
    colors: [] as string[],
    sizes: [] as string[],
  })

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price,
        description: product.description,
        colors: product.colors,
        sizes: product.sizes,
      })
    } else {
      setFormData({
        name: "",
        category: "",
        price: 0,
        description: "",
        colors: [],
        sizes: [],
      })
    }
  }, [product])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      id: product?.id || "",
      ...formData,
      image: product?.image || "/placeholder.svg?height=200&width=200",
    })
  }

  const toggleColor = (color: string) => {
    setFormData((prev) => ({
      ...prev,
      colors: prev.colors.includes(color) ? prev.colors.filter((c) => c !== color) : [...prev.colors, color],
    }))
  }

  const toggleSize = (size: string) => {
    setFormData((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size) ? prev.sizes.filter((s) => s !== size) : [...prev.sizes, size],
    }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product ? "تعديل المنتج" : "إضافة منتج جديد"}</DialogTitle>
          <DialogDescription>
            {product ? "تعديل معلومات المنتج الحالي" : "إضافة منتج جديد إلى المنصة"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">اسم المنتج</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="مثال: تيشيرت قطني أساسي"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">الفئة</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر الفئة" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="price">السعر (جنيه)</Label>
            <Input
              id="price"
              type="number"
              value={formData.price}
              onChange={(e) => setFormData((prev) => ({ ...prev, price: Number(e.target.value) }))}
              placeholder="125"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">الوصف</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="وصف المنتج..."
              className="min-h-[80px]"
            />
          </div>

          <div className="space-y-2">
            <Label>الألوان المتاحة</Label>
            <div className="flex flex-wrap gap-2">
              {availableColors.map((color) => (
                <Badge
                  key={color}
                  variant={formData.colors.includes(color) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleColor(color)}
                >
                  {color}
                  {formData.colors.includes(color) && <X className="h-3 w-3 ml-1" />}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>المقاسات المتاحة</Label>
            <div className="flex flex-wrap gap-2">
              {availableSizes.map((size) => (
                <Badge
                  key={size}
                  variant={formData.sizes.includes(size) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleSize(size)}
                >
                  {size}
                  {formData.sizes.includes(size) && <X className="h-3 w-3 ml-1" />}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4">
            <Button type="submit" className="flex-1">
              {product ? "حفظ التغييرات" : "إضافة المنتج"}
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
