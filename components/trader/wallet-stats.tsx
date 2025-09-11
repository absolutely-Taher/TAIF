import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Calendar, TrendingUp, CreditCard } from "lucide-react"

const stats = [
  {
    title: "إيرادات هذا الشهر",
    value: "8,450 ج.م",
    change: "+18.2%",
    icon: TrendingUp,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950",
  },
  {
    title: "متوسط الإيرادات اليومية",
    value: "285 ج.م",
    change: "+5.1%",
    icon: Calendar,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950",
  },
  {
    title: "إجمالي المعاملات",
    value: "156",
    change: "+12 هذا الأسبوع",
    icon: CreditCard,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950",
  },
  {
    title: "أعلى إيراد يومي",
    value: "1,250 ج.م",
    change: "15 يناير 2024",
    icon: BarChart3,
    color: "text-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-950",
  },
]

export function WalletStats() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading">إحصائيات المحفظة</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center space-x-4 space-x-reverse p-3 border rounded-lg">
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm">{stat.title}</div>
                <div className="font-bold text-lg font-heading">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.change}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
