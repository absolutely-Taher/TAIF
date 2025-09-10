import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"

const orders = [
  {
    id: "ORD-001",
    customer: "سارة أحمد",
    total: "450 ر.س",
    status: "pending",
    statusText: "في الانتظار",
    date: "منذ ساعتين",
  },
  {
    id: "ORD-002",
    customer: "محمد علي",
    total: "320 ر.س",
    status: "confirmed",
    statusText: "مؤكد",
    date: "منذ 4 ساعات",
  },
  {
    id: "ORD-003",
    customer: "فاطمة خالد",
    total: "180 ر.س",
    status: "shipped",
    statusText: "تم الشحن",
    date: "أمس",
  },
  {
    id: "ORD-004",
    customer: "عبدالله سعد",
    total: "650 ر.س",
    status: "delivered",
    statusText: "تم التسليم",
    date: "منذ يومين",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "pending":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
    case "confirmed":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
    case "shipped":
      return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
    case "delivered":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
  }
}

export function RecentOrders() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-heading">الطلبات الأخيرة</CardTitle>
        <Button variant="outline" size="sm">
          عرض الكل
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{order.id}</h4>
                  <Badge className={getStatusColor(order.status)}>{order.statusText}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{order.customer}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-semibold text-primary">{order.total}</span>
                  <span className="text-xs text-muted-foreground">{order.date}</span>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="mr-2">
                <Eye className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
