import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, ShoppingCart, Wallet, TrendingUp } from "lucide-react"

interface TraderStatsProps {
  isPending?: boolean
}

export function TraderStats({ isPending = false }: TraderStatsProps) {
  const stats = [
    {
      title: "إجمالي الأرباح",
      value: isPending ? "0 جنيه" : "2,450 جنيه",
      change: isPending ? "في انتظار الموافقة" : "+450 جنيه هذا الشهر",
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50 dark:bg-green-950",
    },
    {
      title: "الأرباح المتوقعة",
      value: isPending ? "0 جنيه" : "1,200 جنيه",
      change: isPending ? "غير متاح" : "من 8 طلبات معلقة",
      icon: Wallet,
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950",
    },
    {
      title: "عدد الطلبات",
      value: isPending ? "0" : "23",
      change: isPending ? "لم تبدأ البيع بعد" : "+5 هذا الأسبوع",
      icon: ShoppingCart,
      color: "text-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-950",
    },
    {
      title: "نسبة التوصيل",
      value: isPending ? "0%" : "92%",
      change: isPending ? "غير متاح" : "ممتاز",
      icon: Package,
      color: "text-orange-600",
      bgColor: "bg-orange-50 dark:bg-orange-950",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className={isPending ? "opacity-75" : ""}>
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
