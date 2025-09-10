import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, BarChart3 } from "lucide-react"

const metrics = [
  {
    title: "نمو المبيعات",
    value: "+15.2%",
    description: "مقارنة بالشهر الماضي",
    trend: "up",
    details: "2,450,000 ر.س هذا الشهر",
  },
  {
    title: "التجار النشطين",
    value: "89.5%",
    description: "من إجمالي التجار المعتمدين",
    trend: "up",
    details: "1,072 من 1,198 تاجر",
  },
  {
    title: "معدل إكمال الطلبات",
    value: "94.8%",
    description: "تحسن بنسبة 2.3%",
    trend: "up",
    details: "14,625 من 15,432 طلب",
  },
  {
    title: "متوسط قيمة الطلب",
    value: "158 ر.س",
    description: "انخفاض بنسبة 3.1%",
    trend: "down",
    details: "مقارنة بـ 163 ر.س الشهر الماضي",
  },
]

export function PlatformOverview() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-heading flex items-center">
          <BarChart3 className="ml-2 h-5 w-5" />
          نظرة عامة على المنصة
        </CardTitle>
        <Button variant="outline" size="sm">
          عرض التقرير الكامل
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <div key={index} className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-muted-foreground">{metric.title}</h4>
                {metric.trend === "up" ? (
                  <TrendingUp className="h-4 w-4 text-green-600" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-600" />
                )}
              </div>
              <div
                className={`text-2xl font-bold font-heading mb-1 ${
                  metric.trend === "up" ? "text-green-600" : "text-red-600"
                }`}
              >
                {metric.value}
              </div>
              <p className="text-xs text-muted-foreground mb-2">{metric.description}</p>
              <p className="text-xs text-muted-foreground">{metric.details}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-muted/30 rounded-lg">
          <h4 className="font-medium mb-2">ملخص الأداء</h4>
          <p className="text-sm text-muted-foreground">
            تشهد المنصة نمواً مستمراً في المبيعات والتجار النشطين. معدل إكمال الطلبات ممتاز، لكن يُنصح بمراقبة انخفاض متوسط
            قيمة الطلب واتخاذ إجراءات لتحسينه من خلال برامج التسويق والعروض الترويجية.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
