import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UserCheck, ShoppingCart, TrendingUp, Wallet, AlertTriangle } from "lucide-react"

const stats = [
  {
    title: "إيرادات المنصة",
    value: "2,450,000 جنيه",
    change: "+15% من الشهر الماضي",
    icon: TrendingUp,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950",
  },
  {
    title: "أرباح المنصة",
    value: "245,000 جنيه",
    change: "+12% من الشهر الماضي",
    icon: Wallet,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950",
  },
  {
    title: "إجمالي الطلبات",
    value: "15,432",
    change: "+245 اليوم",
    icon: ShoppingCart,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950",
  },
  {
    title: "عدد التجار النشطين",
    value: "1,198",
    change: "+18 هذا الأسبوع",
    icon: UserCheck,
    color: "text-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-950",
  },
  {
    title: "تنبيهات المخزون",
    value: "12",
    change: "منتجات تحتاج تجديد",
    icon: AlertTriangle,
    color: "text-red-600",
    bgColor: "bg-red-50 dark:bg-red-950",
  },
]

export function AdminStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
