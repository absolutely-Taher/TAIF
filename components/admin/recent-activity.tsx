import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, UserPlus, ShoppingCart, AlertTriangle, CheckCircle } from "lucide-react"

const activities = [
  {
    id: "ACT-001",
    type: "trader_approved",
    title: "تم اعتماد تاجر جديد",
    description: "أحمد محمد العلي - ملابس وأزياء",
    time: "منذ 30 دقيقة",
    icon: UserPlus,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950",
  },
  {
    id: "ACT-002",
    type: "order_completed",
    title: "تم إكمال طلب كبير",
    description: "طلب بقيمة 2,500 ر.س من متجر الأناقة",
    time: "منذ ساعة",
    icon: ShoppingCart,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950",
  },
  {
    id: "ACT-003",
    type: "security_alert",
    title: "تنبيه أمني",
    description: "محاولة دخول مشبوهة من IP غير معروف",
    time: "منذ ساعتين",
    icon: AlertTriangle,
    color: "text-red-600",
    bgColor: "bg-red-50 dark:bg-red-950",
  },
  {
    id: "ACT-004",
    type: "system_update",
    title: "تحديث النظام",
    description: "تم تحديث نظام المدفوعات بنجاح",
    time: "منذ 3 ساعات",
    icon: CheckCircle,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950",
  },
]

const getActivityBadge = (type: string) => {
  switch (type) {
    case "trader_approved":
      return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">اعتماد</Badge>
    case "order_completed":
      return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">طلب</Badge>
    case "security_alert":
      return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">أمان</Badge>
    case "system_update":
      return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300">نظام</Badge>
    default:
      return <Badge variant="outline">عام</Badge>
  }
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-heading flex items-center">
          <Activity className="ml-2 h-5 w-5" />
          النشاط الأخير
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-4 space-x-reverse p-3 border rounded-lg">
              <div className={`p-2 rounded-lg ${activity.bgColor} flex-shrink-0`}>
                <activity.icon className={`h-4 w-4 ${activity.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-foreground">{activity.title}</h4>
                  {getActivityBadge(activity.type)}
                </div>
                <p className="text-sm text-muted-foreground mb-2">{activity.description}</p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
