"use client"

import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle, X, MessageSquare } from "lucide-react"
import { useState } from "react"

export function OrderActions({ orderId }: { orderId: string }) {
  const [status, setStatus] = useState("pending")

  const handleStatusChange = (newStatus: string) => {
    setStatus(newStatus)
    // Here you would typically make an API call to update the order status
    console.log(`[v0] Updating order ${orderId} status to ${newStatus}`)
  }

  return (
    <div className="flex items-center space-x-4 space-x-reverse">
      <Select value={status} onValueChange={handleStatusChange}>
        <SelectTrigger className="w-40">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="pending">في الانتظار</SelectItem>
          <SelectItem value="confirmed">مؤكد</SelectItem>
          <SelectItem value="processing">قيد التجهيز</SelectItem>
          <SelectItem value="shipped">تم الشحن</SelectItem>
          <SelectItem value="delivered">تم التسليم</SelectItem>
          <SelectItem value="cancelled">ملغي</SelectItem>
        </SelectContent>
      </Select>

      <Button size="sm" className="bg-green-600 hover:bg-green-700">
        <CheckCircle className="ml-2 h-4 w-4" />
        تأكيد الطلب
      </Button>

      <Button variant="outline" size="sm">
        <MessageSquare className="ml-2 h-4 w-4" />
        تواصل مع العميل
      </Button>

      <Button variant="outline" size="sm" className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent">
        <X className="ml-2 h-4 w-4" />
        إلغاء الطلب
      </Button>
    </div>
  )
}
