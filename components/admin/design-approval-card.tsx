"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { User, Calendar, Check, X, Eye } from "lucide-react"

interface DesignApprovalCardProps {
  design: {
    id: string
    trader: string
    traderId: string
    productName: string
    designImage: string
    status: string
    submittedAt: string
    notes: string
  }
  onApprove: () => void
  onReject: () => void
}

export function DesignApprovalCard({ design, onApprove, onReject }: DesignApprovalCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center justify-between">
          <span>{design.productName}</span>
          <Badge variant="outline" className="text-orange-600 border-orange-200">
            معلق
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Design Preview */}
        <div className="aspect-square bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg flex items-center justify-center border">
          <div className="text-center">
            <Eye className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">معاينة التصميم</p>
          </div>
        </div>

        {/* Trader Info */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">التاجر:</span>
            <span className="font-medium">{design.trader}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">تاريخ الإرسال:</span>
            <span className="font-medium">{design.submittedAt}</span>
          </div>
        </div>

        {/* Notes */}
        {design.notes && (
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground">ملاحظات:</p>
            <p className="text-sm">{design.notes}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-2">
          <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700" onClick={onApprove}>
            <Check className="h-4 w-4 ml-1" />
            موافقة
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="flex-1 text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
            onClick={onReject}
          >
            <X className="h-4 w-4 ml-1" />
            رفض
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
