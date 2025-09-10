"use client"

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { mockTraders } from "@/lib/mock-data"
import { User, Mail, Phone, Building, Calendar, FileText } from "lucide-react"

interface TraderKYCDrawerProps {
  trader: (typeof mockTraders)[0] | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function TraderKYCDrawer({ trader, open, onOpenChange }: TraderKYCDrawerProps) {
  if (!trader) return null

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { label: "في الانتظار", className: "text-orange-600 border-orange-200" },
      approved: { label: "معتمد", className: "text-green-600 border-green-200" },
      rejected: { label: "مرفوض", className: "text-red-600 border-red-200" },
      suspended: { label: "موقوف", className: "text-gray-600 border-gray-200" },
    }
    const config = statusConfig[status as keyof typeof statusConfig]
    return (
      <Badge variant="outline" className={config.className}>
        {config.label}
      </Badge>
    )
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-full sm:max-w-2xl overflow-y-auto">
        <SheetHeader className="text-right">
          <SheetTitle className="flex items-center justify-between">
            <span>مراجعة مستندات التاجر</span>
            {getStatusBadge(trader.status)}
          </SheetTitle>
          <SheetDescription>مراجعة المعلومات الشخصية ومستندات الهوية للتاجر</SheetDescription>
        </SheetHeader>

        <div className="space-y-6 mt-6">
          {/* Trader Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <User className="h-5 w-5 ml-2" />
                المعلومات الشخصية
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">الاسم</p>
                    <p className="font-medium">{trader.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">البريد الإلكتروني</p>
                    <p className="font-medium">{trader.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">رقم الهاتف</p>
                    <p className="font-medium">{trader.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">اسم البراند</p>
                    <p className="font-medium">{trader.brand || "غير محدد"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">تاريخ التسجيل</p>
                    <p className="font-medium">{trader.registrationDate}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* KYC Documents */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <FileText className="h-5 w-5 ml-2" />
                مستندات الهوية
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">صورة البطاقة الأمامية</Label>
                  <div className="border rounded-lg p-4 bg-muted/50">
                    <div className="aspect-[3/2] bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <FileText className="h-12 w-12 text-blue-600 mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">صورة البطاقة الأمامية</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium mb-2 block">صورة البطاقة الخلفية</Label>
                  <div className="border rounded-lg p-4 bg-muted/50">
                    <div className="aspect-[3/2] bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <FileText className="h-12 w-12 text-green-600 mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">صورة البطاقة الخلفية</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">ملاحظات</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">ملاحظات التاجر</Label>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-sm">{trader.notes || "لا توجد ملاحظات"}</p>
                  </div>
                </div>
                <div>
                  <Label htmlFor="admin-notes" className="text-sm font-medium mb-2 block">
                    ملاحظات المدير
                  </Label>
                  <Textarea id="admin-notes" placeholder="أضف ملاحظاتك حول هذا التاجر..." className="min-h-[100px]" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          {trader.status === "pending" && (
            <div className="flex items-center gap-3 pt-4 border-t">
              <Button className="flex-1 bg-green-600 hover:bg-green-700">اعتماد التاجر</Button>
              <Button variant="outline" className="flex-1 text-red-600 border-red-200 hover:bg-red-50 bg-transparent">
                رفض الطلب
              </Button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
