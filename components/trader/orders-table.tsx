import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye, MoreHorizontal } from "lucide-react"
import Link from "next/link"

const orders = [
  {
    id: "ORD-001",
    orderNumber: "2024-001",
    customer: "سارة أحمد محمد",
    phone: "0501234567",
    items: 3,
    total: "450.00",
    status: "pending",
    statusText: "في الانتظار",
    date: "2024-01-15",
    time: "14:30",
  },
  {
    id: "ORD-002",
    orderNumber: "2024-002",
    customer: "محمد علي السعد",
    phone: "0509876543",
    items: 2,
    total: "320.00",
    status: "confirmed",
    statusText: "مؤكد",
    date: "2024-01-15",
    time: "12:15",
  },
  {
    id: "ORD-003",
    orderNumber: "2024-003",
    customer: "فاطمة خالد الغامدي",
    phone: "0555555555",
    items: 1,
    total: "180.00",
    status: "shipped",
    statusText: "تم الشحن",
    date: "2024-01-14",
    time: "16:45",
  },
  {
    id: "ORD-004",
    orderNumber: "2024-004",
    customer: "عبدالله سعد المطيري",
    phone: "0512345678",
    items: 4,
    total: "650.00",
    status: "delivered",
    statusText: "تم التسليم",
    date: "2024-01-14",
    time: "10:20",
  },
  {
    id: "ORD-005",
    orderNumber: "2024-005",
    customer: "نورا أحمد الزهراني",
    phone: "0598765432",
    items: 2,
    total: "280.00",
    status: "cancelled",
    statusText: "ملغي",
    date: "2024-01-13",
    time: "18:30",
  },
]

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

export function OrdersTable() {
  return (
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-muted/30">
              <tr>
                <th className="text-right p-4 font-medium text-muted-foreground">رقم الطلب</th>
                <th className="text-right p-4 font-medium text-muted-foreground">العميل</th>
                <th className="text-right p-4 font-medium text-muted-foreground">المنتجات</th>
                <th className="text-right p-4 font-medium text-muted-foreground">المبلغ</th>
                <th className="text-right p-4 font-medium text-muted-foreground">الحالة</th>
                <th className="text-right p-4 font-medium text-muted-foreground">التاريخ</th>
                <th className="text-right p-4 font-medium text-muted-foreground">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-muted/20">
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{order.orderNumber}</div>
                      <div className="text-sm text-muted-foreground">{order.id}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{order.customer}</div>
                      <div className="text-sm text-muted-foreground">{order.phone}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm">{order.items} منتج</span>
                  </td>
                  <td className="p-4">
                    <span className="font-semibold text-primary">{order.total} ر.س</span>
                  </td>
                  <td className="p-4">
                    <Badge className={getStatusColor(order.status)}>{order.statusText}</Badge>
                  </td>
                  <td className="p-4">
                    <div>
                      <div className="text-sm">{order.date}</div>
                      <div className="text-xs text-muted-foreground">{order.time}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/trader/orders/${order.id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
