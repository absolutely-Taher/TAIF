"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Bell, Package, CreditCard, AlertCircle } from "lucide-react"

const notifications = [
  {
    id: 1,
    type: "order",
    icon: Package,
    message: "تم تأكيد طلب جديد #1234",
    date: "منذ ساعتين",
    read: false,
  },
  {
    id: 2,
    type: "payment",
    icon: CreditCard,
    message: "تم إيداع 150 جنيه في محفظتك",
    date: "منذ 4 ساعات",
    read: false,
  },
  {
    id: 3,
    type: "alert",
    icon: AlertCircle,
    message: "مخزون المقاس L للهودي الأسود قليل",
    date: "أمس",
    read: true,
  },
  {
    id: 4,
    type: "order",
    icon: Package,
    message: "تم شحن الطلب #1230",
    date: "أمس",
    read: true,
  },
]

export default function NotificationsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [itemsPerPage, setItemsPerPage] = useState("10")

  const filteredNotifications = notifications.filter((notification) =>
    notification.message.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getIconColor = (type: string) => {
    switch (type) {
      case "order":
        return "text-blue-600"
      case "payment":
        return "text-green-600"
      case "alert":
        return "text-yellow-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="space-y-6" dir="auto">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">الإشعارات</h1>
        <p className="text-muted-foreground">تابع آخر التحديثات والإشعارات</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="ابحث في الإشعارات..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10"
          />
        </div>
        <Select value={itemsPerPage} onValueChange={setItemsPerPage}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="10">10 عناصر</SelectItem>
            <SelectItem value="25">25 عنصر</SelectItem>
            <SelectItem value="50">50 عنصر</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Notifications List */}
      {filteredNotifications.length > 0 ? (
        <div className="space-y-3">
          {filteredNotifications.map((notification) => (
            <Card key={notification.id} className={`${!notification.read ? "border-primary/50 bg-primary/5" : ""}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg bg-muted ${getIconColor(notification.type)}`}>
                    <notification.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className={`${!notification.read ? "font-semibold" : ""}`}>{notification.message}</p>
                    <p className="text-sm text-muted-foreground mt-1">{notification.date}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    عرض
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">لا يوجد إشعارات</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
