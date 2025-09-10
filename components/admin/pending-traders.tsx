import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check, X, Eye, Clock } from "lucide-react"

const pendingTraders = [
  {
    id: "TRD-001",
    name: "أحمد محمد العلي",
    email: "ahmed@example.com",
    phone: "0501234567",
    governorate: "الرياض",
    businessType: "ملابس وأزياء",
    submittedAt: "منذ ساعتين",
    nationalId: "1234567890",
  },
  {
    id: "TRD-002",
    name: "فاطمة سعد الغامدي",
    email: "fatima@example.com",
    phone: "0509876543",
    governorate: "مكة المكرمة",
    businessType: "إكسسوارات نسائية",
    submittedAt: "منذ 4 ساعات",
    nationalId: "0987654321",
  },
  {
    id: "TRD-003",
    name: "خالد عبدالله الشمري",
    email: "khalid@example.com",
    phone: "0555555555",
    governorate: "المدينة المنورة",
    businessType: "إلكترونيات",
    submittedAt: "أمس",
    nationalId: "1122334455",
  },
]

export function PendingTraders() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-heading flex items-center">
          <Clock className="ml-2 h-5 w-5 text-orange-600" />
          التجار في الانتظار
        </CardTitle>
        <Badge variant="outline" className="text-orange-600 border-orange-200">
          {pendingTraders.length} طلب
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {pendingTraders.map((trader) => (
            <div key={trader.id} className="border rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{trader.name}</h4>
                  <p className="text-sm text-muted-foreground">{trader.email}</p>
                  <p className="text-sm text-muted-foreground">{trader.phone}</p>
                </div>
                <Badge variant="outline" className="text-orange-600 border-orange-200">
                  {trader.submittedAt}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                <div>
                  <span className="text-muted-foreground">المنطقة: </span>
                  <span className="font-medium">{trader.governorate}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">النشاط: </span>
                  <span className="font-medium">{trader.businessType}</span>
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
