"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, Type, Palette, Send, CheckCircle, Clock, XCircle } from "lucide-react"

const colorOptions = [
  { name: "أسود", hex: "#000000" },
  { name: "أبيض", hex: "#FFFFFF" },
  { name: "أحمر", hex: "#EF4444" },
  { name: "أزرق", hex: "#3B82F6" },
  { name: "أخضر", hex: "#10B981" },
  { name: "أصفر", hex: "#F59E0B" },
  { name: "بنفسجي", hex: "#8B5CF6" },
  { name: "وردي", hex: "#EC4899" },
]

const designHistory = [
  {
    id: 1,
    name: "تصميم الهودي الأول",
    status: "مقبول",
    date: "منذ أسبوع",
    preview: "/hoodie-design-1.jpg",
  },
  {
    id: 2,
    name: "تصميم التيشيرت",
    status: "معلق",
    date: "منذ 3 أيام",
    preview: "/tshirt-design-1.jpg",
  },
  {
    id: 3,
    name: "تصميم الشنطة",
    status: "مرفوض",
    date: "منذ 5 أيام",
    preview: "/bag-design-1.jpg",
    feedback: "التصميم يحتاج لتحسين الألوان والخط",
  },
]

export default function BrandStudioPage() {
  const [designData, setDesignData] = useState({
    text: "",
    logo: null as File | null,
    selectedColors: [] as string[],
    notes: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleColorToggle = (colorHex: string) => {
    setDesignData((prev) => ({
      ...prev,
      selectedColors: prev.selectedColors.includes(colorHex)
        ? prev.selectedColors.filter((c) => c !== colorHex)
        : [...prev.selectedColors, colorHex],
    }))
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setDesignData((prev) => ({ ...prev, logo: file }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setSubmitSuccess(true)
      setIsSubmitting(false)
      setDesignData({ text: "", logo: null, selectedColors: [], notes: "" })
    }, 2000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "مقبول":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "معلق":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "مرفوض":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "مقبول":
        return <CheckCircle className="h-3 w-3" />
      case "معلق":
        return <Clock className="h-3 w-3" />
      case "مرفوض":
        return <XCircle className="h-3 w-3" />
      default:
        return null
    }
  }

  return (
    <div className="space-y-6" dir="auto">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">استوديو البراند</h1>
        <p className="text-muted-foreground">صمم تصميماتك الخاصة وارسلها للمراجعة</p>
      </div>

      {submitSuccess && (
        <Alert>
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>تم إرسال التصميم للمراجعة بنجاح. هنراجعه ونرد عليك خلال 24-48 ساعة.</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Design Tool */}
        <Card>
          <CardHeader>
            <CardTitle>أداة التصميم</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Text Input */}
              <div className="space-y-2">
                <Label htmlFor="text" className="flex items-center gap-2">
                  <Type className="h-4 w-4" />
                  النص
                </Label>
                <Input
                  id="text"
                  placeholder="اكتب النص اللي عايزه على التصميم"
                  value={designData.text}
                  onChange={(e) => setDesignData((prev) => ({ ...prev, text: e.target.value }))}
                />
              </div>

              {/* Logo Upload */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Upload className="h-4 w-4" />
                  رفع لوجو
                </Label>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                  <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" id="logo-upload" />
                  <label htmlFor="logo-upload" className="cursor-pointer">
                    <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      {designData.logo ? designData.logo.name : "اضغط لرفع اللوجو"}
                    </p>
                  </label>
                </div>
              </div>

              {/* Color Selection */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Palette className="h-4 w-4" />
                  اختيار الألوان
                </Label>
                <div className="grid grid-cols-4 gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color.hex}
                      type="button"
                      onClick={() => handleColorToggle(color.hex)}
                      className={`w-12 h-12 rounded-lg border-2 transition-all ${
                        designData.selectedColors.includes(color.hex)
                          ? "border-primary scale-110"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
                {designData.selectedColors.length > 0 && (
                  <p className="text-sm text-muted-foreground">الألوان المختارة: {designData.selectedColors.length}</p>
                )}
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Label htmlFor="notes">ملاحظات إضافية</Label>
                <Textarea
                  id="notes"
                  placeholder="أي ملاحظات أو تفاصيل إضافية عن التصميم"
                  value={designData.notes}
                  onChange={(e) => setDesignData((prev) => ({ ...prev, notes: e.target.value }))}
                  rows={3}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting || (!designData.text && !designData.logo)}
              >
                {isSubmitting ? (
                  "جاري الإرسال..."
                ) : (
                  <>
                    <Send className="ml-2 h-4 w-4" />
                    إرسال للمراجعة
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Live Preview */}
        <Card>
          <CardHeader>
            <CardTitle>معاينة مباشرة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-square bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
              {/* Hoodie Mock */}
              <div className="w-48 h-48 bg-gray-800 rounded-lg relative">
                <div className="absolute inset-4 bg-gray-700 rounded-lg flex items-center justify-center">
                  {designData.text && (
                    <div
                      className="text-center font-bold text-lg"
                      style={{
                        color: designData.selectedColors[0] || "#FFFFFF",
                      }}
                    >
                      {designData.text}
                    </div>
                  )}
                  {designData.logo && (
                    <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center">
                      <span className="text-xs text-white">لوجو</span>
                    </div>
                  )}
                  {!designData.text && !designData.logo && (
                    <span className="text-gray-400 text-sm">معاينة التصميم</span>
                  )}
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground text-center mt-4">هذه معاينة تقريبية للتصميم على الهودي</p>
          </CardContent>
        </Card>
      </div>

      {/* Design History */}
      <Card>
        <CardHeader>
          <CardTitle>تاريخ التصميمات</CardTitle>
        </CardHeader>
        <CardContent>
          {designHistory.length > 0 ? (
            <div className="space-y-4">
              {designHistory.map((design) => (
                <div key={design.id} className="flex items-center gap-4 p-4 border rounded-lg">
                  <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden">
                    <img
                      src={design.preview || "/placeholder.svg"}
                      alt={design.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{design.name}</h4>
                    <p className="text-sm text-muted-foreground">{design.date}</p>
                    {design.feedback && <p className="text-sm text-red-600 mt-1">{design.feedback}</p>}
                  </div>
                  <Badge className={`${getStatusColor(design.status)} flex items-center gap-1`}>
                    {getStatusIcon(design.status)}
                    {design.status}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">لسه ماعندكش تصميمات</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
