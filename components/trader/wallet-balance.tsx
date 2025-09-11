import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wallet, TrendingUp, TrendingDown, Download } from "lucide-react"

const balanceData = {
  available: 15750.0,
  pending: 2500.0,
  total: 18250.0,
  monthlyChange: 12.5,
  lastUpdated: "منذ 5 دقائق",
}

export function WalletBalance() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-heading flex items-center">
          <Wallet className="ml-2 h-5 w-5" />
          رصيد المحفظة
        </CardTitle>
        <Button variant="outline" size="sm">
          <Download className="ml-2 h-4 w-4" />
          تصدير كشف حساب
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Available Balance */}
          <div className="text-center p-6 bg-primary/5 rounded-lg border border-primary/20">
            <div className="text-3xl font-bold font-heading text-primary mb-2">
              {balanceData.available.toLocaleString()} ج.م
            </div>
            <div className="text-sm text-muted-foreground mb-1">الرصيد المتاح</div>
            <div className="text-xs text-muted-foreground">متاح للسحب فوراً</div>
          </div>

          {/* Pending Balance */}
          <div className="text-center p-6 bg-orange-50 dark:bg-orange-950 rounded-lg border border-orange-200 dark:border-orange-800">
            <div className="text-3xl font-bold font-heading text-orange-600 mb-2">
              {balanceData.pending.toLocaleString()} ج.م
            </div>
            <div className="text-sm text-muted-foreground mb-1">في الانتظار</div>
            <div className="text-xs text-muted-foreground">سيتم إضافته خلال 3-5 أيام</div>
          </div>

          {/* Total Balance */}
          <div className="text-center p-6 bg-muted/30 rounded-lg">
            <div className="text-3xl font-bold font-heading text-foreground mb-2">
              {balanceData.total.toLocaleString()} ج.م
            </div>
            <div className="text-sm text-muted-foreground mb-1">إجمالي الرصيد</div>
            <div className="flex items-center justify-center text-xs">
              {balanceData.monthlyChange > 0 ? (
                <TrendingUp className="ml-1 h-3 w-3 text-green-600" />
              ) : (
                <TrendingDown className="ml-1 h-3 w-3 text-red-600" />
              )}
              <span className={balanceData.monthlyChange > 0 ? "text-green-600" : "text-red-600"}>
                {Math.abs(balanceData.monthlyChange)}% هذا الشهر
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between text-sm text-muted-foreground">
          <span>آخر تحديث: {balanceData.lastUpdated}</span>
          <span>العملة: الجنيه المصري (EGP)</span>
        </div>
      </CardContent>
    </Card>
  )
}
