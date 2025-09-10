"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SalesChart } from "@/components/shared/charts/sales-chart"
import { RevenueChart } from "@/components/shared/charts/revenue-chart"
import { mockSalesData, mockRevenueData } from "@/lib/mock-data"

export function AdminCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-heading">اتجاه المبيعات</CardTitle>
          <p className="text-sm text-muted-foreground">المبيعات خلال الأشهر الماضية</p>
        </CardHeader>
        <CardContent>
          <SalesChart data={mockSalesData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-heading">الأرباح حسب الفئة</CardTitle>
          <p className="text-sm text-muted-foreground">توزيع الأرباح على فئات المنتجات</p>
        </CardHeader>
        <CardContent>
          <RevenueChart data={mockRevenueData} />
        </CardContent>
      </Card>
    </div>
  )
}
