"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { UserCheck, CreditCard, Palette, ChevronLeft } from "lucide-react"
import Link from "next/link"

const inboxItems = [
  {
    title: "تجار في انتظار الموافقة",
    count: 5,
    description: "طلبات جديدة تحتاج مراجعة",
    icon: UserCheck,
    href: "/admin/traders",
    color: "bg-blue-50 dark:bg-blue-950 text-blue-600",
  },
  {
    title: "طلبات سحب",
    count: 8,
    description: "طلبات سحب معلقة",
    icon: CreditCard,
    href: "/admin/payments",
    color: "bg-green-50 dark:bg-green-950 text-green-600",
  },
  {
    title: "تصميمات معلقة",
    count: 3,
    description: "تصميمات تحتاج موافقة",
    icon: Palette,
    href: "/admin/products",
    color: "bg-purple-50 dark:bg-purple-950 text-purple-600",
  },
]

export function AdminDashboardInbox() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-heading">صندوق الوارد</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {inboxItems.map((item, index) => (
          <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${item.color}`}>
                <item.icon className="h-4 w-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-medium">{item.title}</h4>
                  <Badge variant="secondary">{item.count}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href={item.href}>
                <ChevronLeft className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
