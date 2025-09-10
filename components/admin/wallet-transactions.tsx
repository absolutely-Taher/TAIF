import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { ArrowUpRight, ArrowDownLeft, Search, Filter, Download } from "lucide-react"

const transactions = [
  {
    id: "TXN-001",
    traderId: "TRD-123",
    traderName: "أحمد محمد العلي",
    type: "credit",
    amount: 450.0,
    description: "دفعة من طلب ORD-001",
    status: "completed",
    statusText: "مكتمل",
    date: "2024-01-15",
    time: "14:30",
  },
  {
    id: "TXN-002",
    traderId: "TRD-456",
    traderName: "فاطمة سعد الغامدي",
    type: "debit",
    amount: 1500.0,
    description: "سحب إلى الحساب البنكي",
    status: "completed",
    statusText: "مكتمل",
    date: "2024-01-15",
    time: "12:15",
  },
  {
    id: "TXN-003",
    traderId: "TRD-789",
    traderName: "خالد عبدالله الشمري",
    type: "debit",
    amount: 50.0,
    description: "رسوم منصة (5%)",
    status: "completed",
    statusText: "مكتمل",
    date: "2024-01-15",
    time: "14:35",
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

export function WalletTransactions() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-heading">جميع معاملات المحافظ</CardTitle>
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
          <Button variant="outline" size="sm">
            <Download className="ml-2 h-4 w-4" />
            تصدير
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-muted/30">
              <tr>
                <th className="text-right p-4 font-medium text-muted-foreground">المعاملة</th>
                <th className="text-right p-4 font-medium text-muted-foreground">التاجر</th>
                <th className="text-right p-4 font-medium text-muted-foreground">النوع</th>
                <th className="text-right p-4 font-medium text-muted-foreground">المبلغ</th>
                <th className="text-right p-4 font-medium text-muted-foreground">الحالة</th>
                <th className="text-right p-4 font-medium text-muted-foreground">التاريخ</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="border-b hover:bg-muted/20">
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{transaction.id}</div>
                      <div className="text-sm text-muted-foreground">{transaction.description}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{transaction.traderName}</div>
                      <div className="text-sm text-muted-foreground">{transaction.traderId}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <div
                        className={`p-1 rounded-full ${
                          transaction.type === "credit"
                            ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
                            : "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300"
                        }`}
                      >
                        {transaction.type === "credit" ? (
                          <ArrowDownLeft className="h-3 w-3" />
                        ) : (
                          <ArrowUpRight className="h-3 w-3" />
                        )}
                      </div>
                      <span className="text-sm">{transaction.type === "credit" ? "إيداع" : "سحب"}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span
                      className={`font-semibold ${transaction.type === "credit" ? "text-green-600" : "text-red-600"}`}
                    >
                      {transaction.type === "credit" ? "+" : "-"}
                      {transaction.amount.toLocaleString()} ر.س
                    </span>
                  </td>
                  <td className="p-4">
                    <Badge className={getStatusColor(transaction.status)}>{transaction.statusText}</Badge>
                  </td>
                  <td className="p-4">
                    <div>
                      <div className="text-sm">{transaction.date}</div>
                      <div className="text-xs text-muted-foreground">{transaction.time}</div>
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
