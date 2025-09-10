import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wallet, TrendingUp, Users, AlertTriangle, CreditCard, DollarSign } from "lucide-react"

const stats = [
  {
    title: "إجمالي أرصدة التجار",
    value: "2,450,000 ر.س",
    change: "+15% من الشهر الماضي",
    icon: Wallet,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950",
  },
  {
    title: "المعاملات اليوم",
    value: "1,247",
    change: "+23 من أمس",
    icon: CreditCard,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950",
  },
  {
    title: "طلبات السحب المعلقة",
    value: "15",
    change: "بقيمة 45,000 ر.س",
    icon: AlertTriangle,
    color: "text-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-950",
  },
  {
    title: "إجمالي الإيرادات",
    value: "125,000 ر.س",
    change: "رسوم المنصة هذا الشهر",
    icon: DollarSign,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950",
  },
  {
    title: "التجار النشطين مالياً",
    value: "1,089",
    change: "من أصل 1,198 تاجر",
    icon: Users,
    color: "text-cyan-600",
    bgColor: "bg-cyan-50 dark:bg-cyan-950",
  },
  {
    title: "نمو المعاملات",
    value: "+18.5%",
    change: "مقارنة بالشهر الماضي",
    icon: TrendingUp,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50 dark:bg-emerald-950",
  },
]

export function AdminWalletStats() {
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
