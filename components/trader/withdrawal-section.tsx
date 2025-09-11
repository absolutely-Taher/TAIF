"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Banknote, Clock, CheckCircle, AlertTriangle } from "lucide-react"
import { useState } from "react"

const withdrawalRequests = [
  {
    id: "WTH-001",
    amount: 1500.0,
    status: "pending",
    statusText: "قيد المراجعة",
    requestDate: "2024-01-14",
    expectedDate: "2024-01-17",
  },
  {
    id: "WTH-002",
    amount: 2000.0,
    status: "completed",
    statusText: "مكتمل",
    requestDate: "2024-01-10",
    completedDate: "2024-01-12",
  },
]

const getWithdrawalStatusColor = (status: string) => {
  switch (status) {
    case "pending":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
    case "completed":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
    case "rejected":
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
  }
}

export function WithdrawalSection() {
  const [withdrawalAmount, setWithdrawalAmount] = useState("")
  const [withdrawalMethod, setWithdrawalMethod] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const availableBalance = 15750.0
  const minWithdrawal = 100.0

  const handleWithdrawal = async () => {
    const amount = Number.parseFloat(withdrawalAmount)

    if (amount < minWithdrawal) {
      alert(`الحد الأدنى للسحب هو ${minWithdrawal} جنيه`)
      return
    }

    if (amount > availableBalance) {
      alert("المبلغ أكبر من الرصيد المتاح")
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      alert("تم إرسال طلب السحب بنجاح")
      setWithdrawalAmount("")
      setWithdrawalMethod("")
    } catch (error) {
      alert("حدث خطأ أثناء إرسال الطلب")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* New Withdrawal Request */}
      <Card>
        <CardHeader>
          <CardTitle className="font-heading flex items-center">
            <Banknote className="ml-2 h-5 w-5" />
            طلب سحب جديد
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              الرصيد المتاح للسحب: <strong>{availableBalance.toLocaleString()} جنيه</strong>
              <br />
              الحد الأدنى للسحب: {minWithdrawal} جنيه
            </AlertDescription>
          </Alert>

          <div className="space-y-2">
            <Label htmlFor="amount">المبلغ المطلوب سحبه</Label>
            <Input
              id="amount"
              type="number"
              placeholder="0.00"
              value={withdrawalAmount}
              onChange={(e) => setWithdrawalAmount(e.target.value)}
              min={minWithdrawal}
              max={availableBalance}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="method">طريقة السحب</Label>
            <Select value={withdrawalMethod} onValueChange={setWithdrawalMethod}>
              <SelectTrigger>
                <SelectValue placeholder="اختر طريقة السحب" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vodafone_cash">فودافون كاش</SelectItem>
                <SelectItem value="etisalat_cash">اتصالات كاش</SelectItem>
                <SelectItem value="instapay">إنستا باي</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            className="w-full"
            onClick={handleWithdrawal}
            disabled={!withdrawalAmount || !withdrawalMethod || isSubmitting}
          >
            {isSubmitting ? "جاري الإرسال..." : "إرسال طلب السحب"}
          </Button>

          <div className="text-xs text-muted-foreground space-y-1">
            <p>• يتم معالجة طلبات السحب خلال 1-2 يوم عمل</p>
            <p>• رسوم السحب: مجاني للمبالغ أكثر من 500 جنيه</p>
            <p>• رسوم السحب: 10 جنيه للمبالغ أقل من 500 جنيه</p>
          </div>
        </CardContent>
      </Card>

      {/* Withdrawal History */}
      <Card>
        <CardHeader>
          <CardTitle className="font-heading flex items-center">
            <Clock className="ml-2 h-5 w-5" />
            طلبات السحب السابقة
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {withdrawalRequests.map((request) => (
              <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <div
                    className={`p-2 rounded-full ${
                      request.status === "completed"
                        ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
                        : request.status === "pending"
                          ? "bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300"
                          : "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300"
                    }`}
                  >
                    {request.status === "completed" ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : request.status === "pending" ? (
                      <Clock className="h-4 w-4" />
                    ) : (
                      <AlertTriangle className="h-4 w-4" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2 space-x-reverse mb-1">
                      <span className="font-medium">{request.amount.toLocaleString()} جنيه</span>
                      <Badge className={getWithdrawalStatusColor(request.status)}>{request.statusText}</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span>طلب في: {request.requestDate}</span>
                      {request.status === "completed" && request.completedDate && (
                        <span> • اكتمل في: {request.completedDate}</span>
                      )}
                      {request.status === "pending" && request.expectedDate && (
                        <span> • متوقع: {request.expectedDate}</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">{request.id}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
