"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Plus, Minus, Package } from "lucide-react"

const governorates = [
  { name: "القاهرة", shipping: 25 },
  { name: "الجيزة", shipping: 25 },
  { name: "الإسكندرية", shipping: 30 },
  { name: "الشرقية", shipping: 35 },
  { name: "الدقهلية", shipping: 35 },
  { name: "البحيرة", shipping: 35 },
]

const sampleProducts = [
  { id: 1, name: "هودي قطني كلاسيك", price: 180, profit: 45, image: "/cozy-hoodie.png" },
  { id: 2, name: "تيشيرت قطن 100%", price: 120, profit: 30, image: "/plain-white-tshirt.png" },
]

export default function CreateOrderPage() {
  const [customerData, setCustomerData] = useState({
    name: "",
    phone: "",
    governorate: "",
    address: "",
    landingPage: "",
    notes: "",
  })

  const [cart, setCart] = useState([
    {
      product: sampleProducts[0],
      quantity: 1,
      size: "M",
      color: "أسود",
      price: sampleProducts[0].price,
      profit: sampleProducts[0].profit,
    },
  ])

  const [isPending] = useState(false)

  const selectedGovernorate = governorates.find((g) => g.name === customerData.governorate)
  const shippingCost = selectedGovernorate?.shipping || 0

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalProfit = cart.reduce((sum, item) => sum + item.profit * item.quantity, 0)
  const total = subtotal + shippingCost

  const updateQuantity = (index: number, change: number) => {
    setCart((prev) =>
      prev.map((item, i) => (i === index ? { ...item, quantity: Math.max(1, item.quantity + change) } : item)),
    )
  }

  const removeItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-6" dir="auto">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">إنشاء طلب جديد</h1>
        <p className="text-muted-foreground">اعمل طلب جديد لعميلك</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Customer Data */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>بيانات العميل</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">اسم العميل *</Label>
                  <Input
                    id="name"
                    placeholder="ادخل اسم العميل"
                    value={customerData.name}
                    onChange={(e) => setCustomerData((prev) => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">رقم التليفون *</Label>
                  <Input
                    id="phone"
                    placeholder="01xxxxxxxxx"
                    value={customerData.phone}
                    onChange={(e) => setCustomerData((prev) => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="governorate">المحافظة *</Label>
                <Select onValueChange={(value) => setCustomerData((prev) => ({ ...prev, governorate: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختار المحافظة" />
                  </SelectTrigger>
                  <SelectContent>
                    {governorates.map((gov) => (
                      <SelectItem key={gov.name} value={gov.name}>
                        {gov.name} - {gov.shipping} جنيه شحن
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">العنوان الكامل *</Label>
                <Textarea
                  id="address"
                  placeholder="ادخل العنوان بالتفصيل"
                  value={customerData.address}
                  onChange={(e) => setCustomerData((prev) => ({ ...prev, address: e.target.value }))}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="landingPage">صفحة البيع (اختياري)</Label>
                <Input
                  id="landingPage"
                  placeholder="رابط صفحة الهبوط"
                  value={customerData.landingPage}
                  onChange={(e) => setCustomerData((prev) => ({ ...prev, landingPage: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">ملاحظات (اختياري)</Label>
                <Textarea
                  id="notes"
                  placeholder="أي ملاحظات إضافية"
                  value={customerData.notes}
                  onChange={(e) => setCustomerData((prev) => ({ ...prev, notes: e.target.value }))}
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>

          {/* Cart Items */}
          <Card>
            <CardHeader>
              <CardTitle>المنتجات</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cart.map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                  <img
                    src={item.product.image || "/placeholder.svg"}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold">{item.product.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {item.color} - {item.size}
                    </p>
                    <p className="text-sm font-medium">{item.price} جنيه</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(index, -1)}
                      className="h-8 w-8 p-0"
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(index, 1)}
                      className="h-8 w-8 p-0"
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    حذف
                  </Button>
                </div>
              ))}

              <Button variant="outline" className="w-full bg-transparent">
                <Package className="ml-2 h-4 w-4" />
                إضافة منتج
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div>
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle>ملخص الطلب</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">إجمالي المنتجات:</span>
                  <span>{subtotal} جنيه</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">الشحن:</span>
                  <span>{shippingCost} جنيه</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>المجموع:</span>
                  <span>{total} جنيه</span>
                </div>
                <div className="flex justify-between text-green-600 font-semibold">
                  <span>ربحك:</span>
                  <span>{totalProfit} جنيه</span>
                </div>
              </div>

              <Button
                className="w-full"
                size="lg"
                disabled={isPending || !customerData.name || !customerData.phone || !customerData.governorate}
              >
                إرسال الطلب
              </Button>

              {isPending && <p className="text-sm text-muted-foreground text-center">غير متاح لحين موافقة الإدارة</p>}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
