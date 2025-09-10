import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, BarChart3 } from "lucide-react"

const walletMetrics = [
  {
    title: "متوسط رصيد التاجر",
    value: "2,250 ر.س",
    change: "+8.5%",
    trend: "up",
  },
  {
    title: "معدل السحب الشهري",
    value: "85%",
    change: "+2.1%",
    trend: "up",
  },
  {
    title: "متوسط طلب السحب",
    value: "1,450 ر.س",
    change: "-3.2%",
    trend: "down",
  },
  {
    title: "وقت معالجة الطلبات",
    value: "2.5 يوم",
    change: "-0.5 يوم",
    trend: "up",
  },
]

export function WalletOverview() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-heading flex items-center">
          <BarChart3 className="ml-2 h-5 w-5" />
          نظرة عامة على المحافظ
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4">
          {walletMetrics.map((metric, index) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex-1">
                <div className="text-sm text-muted-foreground">{metric.title}</div>
                <div className="font-bold text-lg font-heading">{metric.value}</div>
              </div>
              <div className="flex items-center space-x-1 space-x-reverse">
                {metric.trend === "up" ? (
                  <TrendingUp className="h-4 w-4 text-green-600" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-600" />
                )}
                <span className={`text-sm ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                  {metric.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
