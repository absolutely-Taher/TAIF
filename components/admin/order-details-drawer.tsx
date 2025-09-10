"use client"

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Package, User, Phone, MapPin, Calendar, CreditCard, AlertTriangle } from "lucide-react"

interface OrderDetailsDrawerProps {
  order: {
    id: string
    trader: string
    traderId: string
    status: string
    total: number
    createdAt: string
    customer: {
      name: string
      phone: string
      address: string
    }
    products: Array<{
      name: string
      quantity: number
      price: number
    }>
    isDispute: boolean
  } | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function OrderDetailsDrawer({ order, open, onOpenChange }: OrderDetailsDrawerProps) {
  if (!order) return null

  const getStatusBadge = (status: string, isDispute: boolean) => {
    if (isDispute) {
      return (
        <Badge variant="outline" className="text-red-600 border-red-200">
          نزاع
        </Badge>
      )
    }

    const statusConfig = {
      pending: { label: "في الانتظار", className: "text-orange-600 border-orange-200" },
      confirmed: { label: "مؤكد", className: "text-blue-600 border-blue-200" },
      processing: { label: "قيد التجهيز", className: "text-purple-600 border-purple-200" },
      shipped: { label: "تم الشحن", className: "text-cyan-600 border-cyan-200" },
      delivered: { label: "تم التسليم", className: "text-green-600 border-green-200" },
      cancelled: { label: "ملغي", className: "text-gray-600 border-gray-200" },
    }
    const config = statusConfig[status as keyof typeof statusConfig]
    return (
      <Badge variant="outline" className={config.className}>
        {config.label}
      </Badge>
    )
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-full sm:max-w-2xl overflow-y-auto">
        <SheetHeader className="text-right">
          <SheetTitle className="flex items-center justify-between">
            <span>تفاصيل الطلب {order.id}</span>
            {getStatusBadge(order.status, order.isDispute)}
          </SheetTitle>
          <SheetDescription>عرض تفاصيل الطلب والعميل والمنتجات</SheetDescription>
        </SheetHeader>

        <div className="space-y-6 mt-6">
          {/* Order Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Package className="h-5 w-5 ml-2" />
                معلومات الطلب
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">رقم الطلب</p>
                    <p className="font-mono font-medium">{order.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">التاجر</p>
                    <p className="font-medium">{order.trader}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">تاريخ الإنشاء</p>
                    <p className="font-medium">{order.createdAt}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">الإجمالي</p>
                    <p className="font-medium text-lg">{order.total} جنيه</p>
                  </div>
                </div>
              </div>
              {order.isDispute && (
                <div className="p-3 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg">
                  <div className="flex items-center gap-2 text-red-600">
                    <AlertTriangle className="h-4 w-4" />
                    <span className="font-medium">هذا الطلب محل نزاع</span>
                  </div>
                  <p className="text-sm text-red-600 mt-1">يحتاج إلى مراجعة ومتابعة من الإدارة</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Customer Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <User className="h-5 w-5 ml-2" />
                معلومات العميل
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center gap-3">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">اسم العميل</p>
                    <p className="font-medium">{order.customer.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">رقم الهاتف</p>
                    <p className="font-medium">{order.customer.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                  <div>
                    <p className="text-sm text-muted-foreground">عنوان التسليم</p>
                    <p className="font-medium">{order.customer.address}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Products */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Package className="h-5 w-5 ml-2" />
                المنتجات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.products.map((product, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium">{product.name}</h4>
                        <p className="text-sm text-muted-foreground">الكمية: {product.quantity}</p>
                      </div>
                      <div className="text-left">
                        <p className="font-medium">{product.price} جنيه</p>
                        <p className="text-sm text-muted-foreground">للقطعة الواحدة</p>
                      </div>
                    </div>
                    {index < order.products.length - 1 && <Separator className="mt-4" />}
                  </div>
                ))}
                <Separator />
                <div className="flex items-center justify-between font-medium text-lg">
                  <span>الإجمالي</span>
                  <span>{order.total} جنيه</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-4 border-t">
            {order.isDispute ? (
              <Button className="flex-1 bg-green-600 hover:bg-green-700">حل النزاع</Button>
            ) : (
              <Button variant="outline" className="flex-1 text-red-600 border-red-200 hover:bg-red-50 bg-transparent">
                <AlertTriangle className="h-4 w-4 ml-1" />
                تعليم كنزاع
              </Button>
            )}
            <Button variant="outline" className="flex-1 bg-transparent">
              إرسال رسالة للتاجر
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
