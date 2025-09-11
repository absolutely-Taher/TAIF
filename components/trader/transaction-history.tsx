import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowUpRight, ArrowDownLeft, Filter, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

const transactions = [
  {
    id: "TXN-001",
    type: "credit",
    amount: 450.0,
    description: "دفعة من طلب ORD-001",
    orderId: "ORD-001",
    status: "completed",
    statusText: "مكتمل",
    date: "2024-01-15",
    time: "14:30",
  },
  {
    id: "TXN-002",
    type: "credit",
    amount: 320.0,
    description: "دفعة من طلب ORD-002",
    orderId: "ORD-002",
    status: "completed",
    statusText: "مكتمل",
    date: "2024-01-15",
    time: "12:15",
  },
  {
    id: "TXN-003",
    type: "debit",
    amount: 50.0,
    description: "رسوم منصة (5%)",
    orderId: "ORD-001",
    status: "completed",
    statusText: "مكتمل",
    date: "2024-01-15",
    time: "14:35",
  },
  {
    id: "TXN-004",
    type: "credit",
    amount: 180.0,
    description: "دفعة من طلب ORD-003",
    orderId: "ORD-003",
    status: "pending",
    statusText: "في الانتظار",
    date: "2024-01-14",
    time: "16:45",
  },
  {
    id: "TXN-005",
    type: "debit",
    amount: 1500.0,
    description: "سحب إلى الحساب البنكي",
    orderId: null,
    status: "completed",
    statusText: "مكتمل",
    date: "2024-01-14",
    time: "10:20",
  },
  {
    id: "TXN-006",
    type: "credit",
    amount: 280.0,
    description: "دفعة من طلب ORD-005",
    orderId: "ORD-005",
    status: "failed",
    statusText: "فشل",
    date: "2024-01-13",
    time: "18:30",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
    case "pending":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
    case "failed":
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
  }
}

export function TransactionHistory() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-heading">سجل المعاملات</CardTitle>
        <div className="flex items-center space-x-2 space-x-reverse">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="البحث..." className="pr-10 w-40" />
          </div>
          <Select>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="النوع" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">الكل</SelectItem>
              <SelectItem value="credit">إيداع</SelectItem>
              <SelectItem value="debit">سحب</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Filter className="ml-2 h-4 w-4" />
            فلترة
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-4 space-x-reverse">
                <div
                  className={`p-2 rounded-full ${
                    transaction.type === "credit"
                      ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
                      : "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300"
                  }`}
                >
                  {transaction.type === "credit" ? (
                    <ArrowDownLeft className="h-4 w-4" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 space-x-reverse mb-1">
                    <h4 className="font-medium">{transaction.description}</h4>
                    <Badge className={getStatusColor(transaction.status)}>{transaction.statusText}</Badge>
                  </div>
                  <div className="flex items-center space-x-4 space-x-reverse text-sm text-muted-foreground">
                    <span>{transaction.id}</span>
                    {transaction.orderId && <span>الطلب: {transaction.orderId}</span>}
                    <span>
                      {transaction.date} - {transaction.time}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-left">
                <div
                  className={`font-semibold text-lg ${
                    transaction.type === "credit" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {transaction.type === "credit" ? "+" : "-"}
                  {transaction.amount.toLocaleString()} ج.م
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center">
          <Button variant="outline">تحميل المزيد من المعاملات</Button>
        </div>
      </CardContent>
    </Card>
  )
}
