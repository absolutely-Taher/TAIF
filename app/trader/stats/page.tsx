"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, DollarSign, ShoppingCart, Package } from "lucide-react"
import { SalesChart } from "@/components/shared/charts/sales-chart"
import { RevenueChart } from "@/components/shared/charts/revenue-chart"

const kpis = [
  {
    title: "الإيرادات",
    value: "12,450 جنيه",
    change: "+15% من الشهر الماضي",
    icon: DollarSign,
    color: "text-green-600",
  },
  {
    title: "الأرباح",
    value: "3,120 جنيه",
    change: "+8% من الشهر الماضي",
    icon: TrendingUp,
    color: "text-blue-600",
  },
  {
    title: "عدد المبيعات",
    value: "89 قطعة",
    change: "+12 قطعة هذا الأسبوع",
    icon: ShoppingCart,
    color: "text-purple-600",
  },
  {
    title: "متوسط ربح القطعة",
    value: "35 جنيه",
    change: "ثابت",
    icon: Package,
    color: "text-orange-600",
  },
]

const topProducts = [
  { name: "هودي قطني كلاسيك", sales: 23, revenue: "4,140 جنيه" },
  { name: "تيشيرت قطن 100%", sales: 18, revenue: "2,160 جنيه" },
  { name: "شنطة قماش عملية", sales: 12, revenue: "1,020 جنيه" },
]

export default function StatsPage() {
  return (
    <div className="space-y-6" dir="auto">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">الإحصائيات</h1>
        <p className="text-muted-foreground">تابع أداء مبيعاتك وأرباحك</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
              <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-heading">{kpi.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{kpi.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>اتجاه المبيعات (آخر 6 شهور)</CardTitle>
          </CardHeader>
          <CardContent>
            <SalesChart
              data={[
                { name: "يناير", sales: 12, revenue: 1450 },
                { name: "فبراير", sales: 18, revenue: 2100 },
                { name: "مارس", sales: 22, revenue: 2650 },
                { name: "أبريل", sales: 19, revenue: 2300 },
                { name: "مايو", sales: 25, revenue: 3050 },
                { name: "يونيو", sales: 28, revenue: 3400 },
              ]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>الأرباح حسب الفئة</CardTitle>
          </CardHeader>
          <CardContent>
            <RevenueChart
              data={[
                { category: "تيشيرتات", revenue: 4140, profit: 620 },
                { category: "هوديز", revenue: 2980, profit: 480 },
                { category: "حقائب", revenue: 1820, profit: 260 },
                { category: "إكسسوارات", revenue: 860, profit: 120 },
              ]}
            />
          </CardContent>
        </Card>
      </div>

      {/* Top Products */}
      <Card>
        <CardHeader>
          <CardTitle>المنتجات الأكثر مبيعاً</CardTitle>
        </CardHeader>
        <CardContent>
          {topProducts.length > 0 ? (
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-semibold">{product.name}</h4>
                    <p className="text-sm text-muted-foreground">{product.sales} قطعة مباعة</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{product.revenue}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">لسه ماعندكش مبيعات</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
