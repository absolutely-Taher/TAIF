import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MapPin, Phone, Mail, Package } from "lucide-react"

// Mock data - in real app this would come from API
const orderData = {
  id: "ORD-001",
  orderNumber: "2024-001",
  status: "pending",
  statusText: "في الانتظار",
  customer: {
    name: "سارة أحمد محمد",
    phone: "0501234567",
    email: "sara@example.com",
  },
  shippingAddress: {
    governorate: "الرياض",
    city: "الرياض",
    district: "النرجس",
    street: "شارع الأمير محمد بن عبدالعزيز",
    buildingNumber: "1234",
    postalCode: "12345",
  },
  items: [
    {
      id: "1",
      name: "قميص قطني أزرق",
      image: "/blue-cotton-shirt.png",
      quantity: 2,
      price: 120,
      total: 240,
    },
    {
      id: "2",
      name: "حقيبة جلدية بنية",
      image: "/brown-leather-bag.jpg",
      quantity: 1,
      price: 210,
      total: 210,
    },
  ],
  subtotal: 450,
  shippingCost: 0,
  tax: 0,
  total: 450,
  createdAt: "2024-01-15T14:30:00",
  notes: "يرجى التأكد من جودة المنتجات قبل الشحن",
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "pending":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
    case "confirmed":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
    case "processing":
      return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
    case "shipped":
      return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300"
    case "delivered":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
    case "cancelled":
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
  }
}

export function OrderDetails({ orderId }: { orderId: string }) {
  return (
    <div className="space-y-6">
      {/* Order Info */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-heading">معلومات الطلب</CardTitle>
            <Badge className={getStatusColor(orderData.status)}>{orderData.statusText}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm text-muted-foreground">رقم الطلب</span>
              <p className="font-medium">{orderData.orderNumber}</p>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">تاريخ الطلب</span>
              <p className="font-medium">15 يناير 2024 - 2:30 م</p>
            </div>
          </div>
          {orderData.notes && (
            <div>
              <span className="text-sm text-muted-foreground">ملاحظات العميل</span>
              <p className="text-sm mt-1 p-3 bg-muted/30 rounded-lg">{orderData.notes}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Customer Info */}
      <Card>
        <CardHeader>
          <CardTitle className="font-heading">معلومات العميل</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-sm font-medium text-primary">س</span>
            </div>
            <div>
              <p className="font-medium">{orderData.customer.name}</p>
              <div className="flex items-center space-x-4 space-x-reverse text-sm text-muted-foreground">
                <span className="flex items-center">
                  <Phone className="ml-1 h-3 w-3" />
                  {orderData.customer.phone}
                </span>
                <span className="flex items-center">
                  <Mail className="ml-1 h-3 w-3" />
                  {orderData.customer.email}
                </span>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h4 className="font-medium mb-2 flex items-center">
              <MapPin className="ml-2 h-4 w-4" />
              عنوان الشحن
            </h4>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>
                {orderData.shippingAddress.governorate} - {orderData.shippingAddress.city}
              </p>
              <p>حي {orderData.shippingAddress.district}</p>
              <p>{orderData.shippingAddress.street}</p>
              <p>رقم المبنى: {orderData.shippingAddress.buildingNumber}</p>
              <p>الرمز البريدي: {orderData.shippingAddress.postalCode}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Order Items */}
      <Card>
        <CardHeader>
          <CardTitle className="font-heading flex items-center">
            <Package className="ml-2 h-5 w-5" />
            منتجات الطلب
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {orderData.items.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 space-x-reverse p-4 border rounded-lg">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="h-16 w-16 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-medium">{item.name}</h4>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-muted-foreground">الكمية: {item.quantity}</span>
                    <div className="text-left">
                      <div className="text-sm text-muted-foreground">
                        {item.price} ر.س × {item.quantity}
                      </div>
                      <div className="font-semibold text-primary">{item.total} ر.س</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Separator className="my-4" />

          <div className="space-y-2">
            <div className="flex justify-between">
              <span>المجموع الفرعي</span>
              <span>{orderData.subtotal} ر.س</span>
            </div>
            <div className="flex justify-between">
              <span>الشحن</span>
              <span>{orderData.shippingCost === 0 ? "مجاني" : `${orderData.shippingCost} ر.س`}</span>
            </div>
            <div className="flex justify-between">
              <span>الضريبة</span>
              <span>{orderData.tax === 0 ? "غير مطبقة" : `${orderData.tax} ر.س`}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold text-lg">
              <span>المجموع الكلي</span>
              <span className="text-primary">{orderData.total} ر.س</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
