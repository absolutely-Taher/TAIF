"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Plus, Heart, ArrowRight, Star } from "lucide-react"
import Link from "next/link"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const product = {
  id: 1,
  name: "هودي قطني كلاسيك",
  description: "هودي مريح من القطن الخالص، مثالي للطقس البارد والاستخدام اليومي. تصميم كلاسيك يناسب جميع الأعمار.",
  images: ["/hoodie-front.jpg", "/hoodie-back.png", "/hoodie-side.jpg"],
  price: 180,
  profit: 45,
  colors: [
    { name: "أسود", hex: "#000000" },
    { name: "أبيض", hex: "#FFFFFF" },
    { name: "رمادي", hex: "#6B7280" },
  ],
  sizes: ["S", "M", "L", "XL", "XXL"],
  material: "قطن 100% عالي الجودة",
  category: "هوديز",
  designer: {
    name: "استوديو التصميم",
    rating: 4.8,
    products: 156,
  },
}

const sizeChart = [
  { size: "S", chest: "96-101", length: "66", sleeve: "59" },
  { size: "M", chest: "101-106", length: "69", sleeve: "61" },
  { size: "L", chest: "106-111", length: "72", sleeve: "63" },
  { size: "XL", chest: "111-116", length: "75", sleeve: "65" },
  { size: "XXL", chest: "116-121", length: "78", sleeve: "67" },
]

export default function ProductDetailPage() {
  // In a real app, we'd read the [id] param and fetch. For now, ensure navigation works.
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [selectedSize, setSelectedSize] = useState(product.sizes[1])
  const [isPending] = useState(false)

  return (
    <div className="space-y-6" dir="auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/trader/products" className="hover:text-foreground">
          المنتجات
        </Link>
        <ArrowRight className="h-4 w-4" />
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square rounded-lg overflow-hidden bg-muted">
            <img
              src={product.images[selectedImage] || "/placeholder.svg"}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex gap-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square w-20 rounded-lg overflow-hidden border-2 ${
                  selectedImage === index ? "border-primary" : "border-transparent"
                }`}
              >
                <img src={image || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <Badge className="mb-2">{product.category}</Badge>
            <h1 className="font-heading text-2xl font-bold text-foreground">{product.name}</h1>
            <p className="text-muted-foreground mt-2">{product.description}</p>
          </div>

          {/* Pricing */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">سعر البيع:</span>
              <span className="text-2xl font-bold font-heading">{product.price} جنيه</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">ربحك:</span>
              <span className="text-xl font-bold text-green-600">{product.profit} جنيه</span>
            </div>
          </div>

          <Separator />

          {/* Colors */}
          <div className="space-y-3">
            <h3 className="font-semibold">الألوان المتاحة</h3>
            <div className="flex gap-2">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`w-10 h-10 rounded-full border-2 ${
                    selectedColor.name === color.name ? "border-primary" : "border-gray-300"
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">اللون المختار: {selectedColor.name}</p>
          </div>

          {/* Sizes */}
          <div className="space-y-3">
            <h3 className="font-semibold">المقاسات</h3>
            <div className="flex gap-2 flex-wrap">
              {product.sizes.map((size) => (
                <Button
                  key={size}
                  variant={selectedSize === size ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex-1">
                    <Button size="lg" className="w-full" disabled={isPending}>
                      <Plus className="ml-2 h-4 w-4" />
                      أضف للمتجر
                    </Button>
                  </div>
                </TooltipTrigger>
                {isPending && (
                  <TooltipContent>
                    <p>غير متاح لحين موافقة الإدارة</p>
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>

            <Button variant="outline" size="lg" className="px-4 bg-transparent">
              <Heart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Size Chart */}
        <Card>
          <CardHeader>
            <CardTitle>جدول المقاسات (سم)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-right py-2">المقاس</th>
                    <th className="text-right py-2">الصدر</th>
                    <th className="text-right py-2">الطول</th>
                    <th className="text-right py-2">الكم</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeChart.map((row) => (
                    <tr key={row.size} className="border-b">
                      <td className="py-2 font-medium">{row.size}</td>
                      <td className="py-2">{row.chest}</td>
                      <td className="py-2">{row.length}</td>
                      <td className="py-2">{row.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Material & Designer */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>وصف الخامة</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{product.material}</p>
              <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                <li>• مقاوم للانكماش</li>
                <li>• سهل الغسيل والعناية</li>
                <li>• مريح للبشرة</li>
                <li>• يحتفظ بالشكل بعد الغسيل</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>المصمم</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="font-semibold text-primary">ا</span>
                </div>
                <div>
                  <h4 className="font-semibold">{product.designer.name}</h4>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span>{product.designer.rating}</span>
                    </div>
                    <span>•</span>
                    <span>{product.designer.products} منتج</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
