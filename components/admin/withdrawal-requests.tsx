import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check, X, Eye, Clock } from "lucide-react"

const withdrawalRequests = [
  {
    id: "WTH-001",
    traderId: "TRD-123",
    traderName: "أحمد محمد العلي",
    amount: 1500.0,
    method: "تحويل بنكي",
    requestDate: "2024-01-15",
    status: "pending",
    statusText: "في الانتظار",
  },
  {
    id: "WTH-002",
    traderId: "TRD-456",
    traderName: "فاطمة سعد الغامدي",
    amount: 2200.0,
    method: "STC Pay",
    requestDate: "2024-01-15",
    status: "pending",
    statusText: "في الانتظار",
  },
  {
    id: "WTH-003",
    traderId: "TRD-789",
    traderName: "خالد عبدالله الشمري",
    amount: 850.0,
    method: "محفظة البنك",
    requestDate: "2024-01-14",
    status: "pending",
    statusText: "في الانتظار",
  },
]

export function WithdrawalRequests() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-heading flex items-center">
          <Clock className="ml-2 h-5 w-5 text-orange-600" />
          طلبات السحب المعلقة
        </CardTitle>
        <Badge variant="outline" className="text-orange-600 border-orange-200">
          {withdrawalRequests.length} طلب
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {withdrawalRequests.map((request) => (
            <div key={request.id} className="border rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{request.traderName}</h4>
                  <p className="text-sm text-muted-foreground">{request.traderId}</p>
                  <p className="text-sm text-muted-foreground">الطريقة: {request.method}</p>
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg text-primary">{request.amount.toLocaleString()} ر.س</div>
                  <div className="text-xs text-muted-foreground">{request.requestDate}</div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm">
                  <Eye className="ml-2 h-4 w-4" />
                  عرض التفاصيل
                </Button>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                  >
                    <X className="ml-2 h-4 w-4" />
                    رفض
                  </Button>
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    <Check className="ml-2 h-4 w-4" />
                    اعتماد
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
