"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DataTable } from "@/components/shared/data-table"
import { TraderKYCDrawer } from "@/components/admin/trader-kyc-drawer"
import { ConfirmationModal } from "@/components/shared/confirmation-modal"
import { useToast } from "@/hooks/use-toast"
import { mockTraders } from "@/lib/mock-data"
import { Search, Filter, UserCheck, UserX, UserMinus } from "lucide-react"

export default function TradersPage() {
  const [traders, setTraders] = useState(mockTraders)
  const [selectedTrader, setSelectedTrader] = useState<(typeof mockTraders)[0] | null>(null)
  const [isKYCDrawerOpen, setIsKYCDrawerOpen] = useState(false)
  const [confirmModal, setConfirmModal] = useState<{
    open: boolean
    action: "approve" | "reject" | "suspend" | null
    traderId: string | null
  }>({ open: false, action: null, traderId: null })
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const { toast } = useToast()

  const handleTraderAction = (action: "approve" | "reject" | "suspend", traderId: string) => {
    setConfirmModal({ open: true, action, traderId })
  }

  const confirmAction = () => {
    if (!confirmModal.action || !confirmModal.traderId) return

    const actionMap = {
      approve: "approved" as const,
      reject: "rejected" as const,
      suspend: "suspended" as const,
    }

    const actionLabels = {
      approve: "تم اعتماد التاجر بنجاح",
      reject: "تم رفض طلب التاجر",
      suspend: "تم إيقاف التاجر",
    }

    setTraders((prev) =>
      prev.map((trader) =>
        trader.id === confirmModal.traderId ? { ...trader, status: actionMap[confirmModal.action!] } : trader,
      ),
    )

    toast({
      title: "تم تنفيذ الإجراء",
      description: actionLabels[confirmModal.action],
    })

    setConfirmModal({ open: false, action: null, traderId: null })
  }

  const viewKYCDocuments = (trader: (typeof mockTraders)[0]) => {
    setSelectedTrader(trader)
    setIsKYCDrawerOpen(true)
  }

  const filteredTraders = traders.filter((trader) => {
    const matchesSearch =
      trader.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trader.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trader.phone.includes(searchTerm)
    const matchesStatus = statusFilter === "all" || trader.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { label: "في الانتظار", variant: "outline" as const, className: "text-orange-600 border-orange-200" },
      approved: { label: "معتمد", variant: "outline" as const, className: "text-green-600 border-green-200" },
      rejected: { label: "مرفوض", variant: "outline" as const, className: "text-red-600 border-red-200" },
      suspended: { label: "موقوف", variant: "outline" as const, className: "text-gray-600 border-gray-200" },
    }
    const config = statusConfig[status as keyof typeof statusConfig]
    return (
      <Badge variant={config.variant} className={config.className}>
        {config.label}
      </Badge>
    )
  }

  const columns = [
    {
      key: "name",
      header: "الاسم",
      render: (trader: (typeof mockTraders)[0]) => (
        <div>
          <div className="font-medium">{trader.name}</div>
          <div className="text-sm text-muted-foreground">{trader.email}</div>
        </div>
      ),
    },
    {
      key: "phone",
      header: "التليفون",
    },
    {
      key: "brand",
      header: "البراند",
      render: (trader: (typeof mockTraders)[0]) => trader.brand || "غير محدد",
    },
    {
      key: "registrationDate",
      header: "تاريخ التسجيل",
    },
    {
      key: "status",
      header: "الحالة",
      render: (trader: (typeof mockTraders)[0]) => getStatusBadge(trader.status),
    },
    {
      key: "actions",
      header: "الإجراءات",
      render: (trader: (typeof mockTraders)[0]) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => viewKYCDocuments(trader)}>
            عرض المستندات
          </Button>
          {trader.status === "pending" && (
            <>
              <Button
                size="sm"
                variant="outline"
                className="text-green-600 border-green-200 hover:bg-green-50 bg-transparent"
                onClick={() => handleTraderAction("approve", trader.id)}
              >
                <UserCheck className="h-4 w-4 ml-1" />
                موافقة
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                onClick={() => handleTraderAction("reject", trader.id)}
              >
                <UserX className="h-4 w-4 ml-1" />
                رفض
              </Button>
            </>
          )}
          {trader.status === "approved" && (
            <Button
              size="sm"
              variant="outline"
              className="text-gray-600 border-gray-200 hover:bg-gray-50 bg-transparent"
              onClick={() => handleTraderAction("suspend", trader.id)}
            >
              <UserMinus className="h-4 w-4 ml-1" />
              إيقاف
            </Button>
          )}
        </div>
      ),
    },
  ]

  const getConfirmationContent = () => {
    const actionLabels = {
      approve: {
        title: "اعتماد التاجر",
        description: "هل أنت متأكد من اعتماد هذا التاجر؟ سيتمكن من البيع على المنصة.",
        confirmText: "اعتماد",
      },
      reject: {
        title: "رفض التاجر",
        description: "هل أنت متأكد من رفض طلب هذا التاجر؟ لن يتمكن من استخدام المنصة.",
        confirmText: "رفض",
      },
      suspend: {
        title: "إيقاف التاجر",
        description: "هل أنت متأكد من إيقاف هذا التاجر؟ سيتم منعه من البيع مؤقتاً.",
        confirmText: "إيقاف",
      },
    }
    return confirmModal.action ? actionLabels[confirmModal.action] : null
  }

  const confirmContent = getConfirmationContent()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">إدارة التجار</h1>
        <p className="text-muted-foreground">مراجعة واعتماد طلبات التجار الجدد</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>قائمة التجار</span>
            <Badge variant="outline">{filteredTraders.length} تاجر</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="البحث بالاسم، البريد الإلكتروني، أو رقم الهاتف..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <Filter className="h-4 w-4 ml-2" />
                <SelectValue placeholder="فلترة حسب الحالة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الحالات</SelectItem>
                <SelectItem value="pending">في الانتظار</SelectItem>
                <SelectItem value="approved">معتمد</SelectItem>
                <SelectItem value="rejected">مرفوض</SelectItem>
                <SelectItem value="suspended">موقوف</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DataTable data={filteredTraders} columns={columns} emptyMessage="لا توجد تجار" />
        </CardContent>
      </Card>

      <TraderKYCDrawer trader={selectedTrader} open={isKYCDrawerOpen} onOpenChange={setIsKYCDrawerOpen} />

      <ConfirmationModal
        open={confirmModal.open}
        onOpenChange={(open) => setConfirmModal((prev) => ({ ...prev, open }))}
        title={confirmContent?.title || ""}
        description={confirmContent?.description || ""}
        confirmText={confirmContent?.confirmText || "تأكيد"}
        onConfirm={confirmAction}
        variant={confirmModal.action === "reject" || confirmModal.action === "suspend" ? "destructive" : "default"}
      />
    </div>
  )
}
