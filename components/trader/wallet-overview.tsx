import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, ArrowDownLeft, Wallet } from "lucide-react"

const transactions = [
  {
    id: "TXN-001",
    type: "credit",
    amount: "+450 ج.م",
    description: "دفعة من طلب ORD-001",
    date: "منذ ساعتين",
  },
  {
    id: "TXN-002",
    type: "credit",
    amount: "+320 ج.م",
    description: "دفعة من طلب ORD-002",
    date: "منذ 4 ساعات",
  },
  {
    id: "TXN-003",
    type: "debit",
    amount: "-50 ج.م",
    description: "رسوم منصة",
    date: "أمس",
  },
  {
    id: "TXN-004",
    type: "credit",
    amount: "+180 ج.م",
    description: "دفعة من طلب ORD-003",
    date: "منذ يومين",
  },
]

export function WalletOverview() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-heading flex items-center">
          <Wallet className="ml-2 h-5 w-5" />
          نظرة عامة على المحفظة
        </CardTitle>
        <Button variant="outline" size="sm">
          عرض التفاصيل
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <div className="text-2xl font-bold font-heading text-primary">15,750 ر.س</div>
            <div className="text-sm text-muted-foreground">الرصيد المتاح</div>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <div className="text-2xl font-bold font-heading text-green-600">+2,500 ر.س</div>
            <div className="text-sm text-muted-foreground">هذا الشهر</div>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <div className="text-2xl font-bold font-heading text-orange-600">-150 ر.س</div>
            <div className="text-sm text-muted-foreground">الرسوم</div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-medium">المعاملات الأخيرة</h4>
          {transactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3 space-x-reverse">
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
                <div>
                  <p className="font-medium">{transaction.description}</p>
                  <p className="text-sm text-muted-foreground">{transaction.date}</p>
                </div>
              </div>
              <div className={`font-semibold ${transaction.type === "credit" ? "text-green-600" : "text-red-600"}`}>
                {transaction.amount}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
