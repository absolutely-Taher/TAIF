import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, CheckCircle, Package, Truck, MapPin } from "lucide-react"

const timelineEvents = [
  {
    id: "1",
    title: "تم إنشاء الطلب",
    description: "تم استلام الطلب من العميل",
    time: "15 يناير 2024 - 2:30 م",
    status: "completed",
    icon: CheckCircle,
  },
  {
    id: "2",
    title: "في انتظار التأكيد",
    description: "الطلب في انتظار تأكيد التاجر",
    time: "الآن",
    status: "current",
    icon: Clock,
  },
  {
    id: "3",
    title: "تجهيز الطلب",
    description: "سيتم تجهيز المنتجات للشحن",
    time: "قريباً",
    status: "pending",
    icon: Package,
  },
  {
    id: "4",
    title: "الشحن",
    description: "سيتم شحن الطلب للعميل",
    time: "قريباً",
    status: "pending",
    icon: Truck,
  },
  {
    id: "5",
    title: "التسليم",
    description: "سيتم تسليم الطلب للعميل",
    time: "قريباً",
    status: "pending",
    icon: MapPin,
  },
]

export function OrderTimeline({ orderId }: { orderId: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading">تتبع الطلب</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {timelineEvents.map((event, index) => (
            <div key={event.id} className="flex items-start space-x-4 space-x-reverse">
              <div className="flex flex-col items-center">
                <div
                  className={`p-2 rounded-full ${
                    event.status === "completed"
                      ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
                      : event.status === "current"
                        ? "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300"
                        : "bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-500"
                  }`}
                >
                  <event.icon className="h-4 w-4" />
                </div>
                {index < timelineEvents.length - 1 && (
                  <div
                    className={`w-px h-8 mt-2 ${
                      event.status === "completed" ? "bg-green-200 dark:bg-green-800" : "bg-gray-200 dark:bg-gray-700"
                    }`}
                  />
                )}
              </div>
              <div className="flex-1 pb-4">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-sm">{event.title}</h4>
                  {event.status === "current" && (
                    <Badge variant="outline" className="text-blue-600 border-blue-200">
                      الحالي
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mb-1">{event.description}</p>
                <p className="text-xs text-muted-foreground">{event.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
