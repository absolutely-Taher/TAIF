"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DataTable } from "@/components/shared/data-table"
import { OrderDetailsDrawer } from "@/components/admin/order-details-drawer"
import { ConfirmationModal } from "@/components/shared/confirmation-modal"
import { useToast } from "@/hooks/use-toast"
import { Search, Filter, Eye, AlertTriangle, Calendar } from "lucide-react"

// Extended mock orders with more data
const extendedMockOrders = [
  {
    id: "ORD-001",
    trader: "أحمد محمد",
    traderId: "1",
    status: "pending" as const,
    total: 250,
    createdAt: "2024-01-20",
    customer: {
      name: "سارة أحمد",
      phone: "01012345678",
      address: "القاهرة، مصر الجديدة",
    },
    products: [{ name: "تيشيرت قطني", quantity: 2, price: 125 }],
    isDispute: false,
  },
  {
    id: "ORD-002",
    trader: "فاطمة علي",
    traderId: "2",
    status: "confirmed" as const,
    total: 180,
    createdAt: "2024-01-19",
    customer: {
      name: "مريم محمد",
      phone: "01098765432",
      address: "الجيزة، الدقي",
    },
    products: [{ name: "هودي شتوي", quantity: 1, price: 180 }],
    isDispute: false,
  },
  {
    id: "ORD-003",
    trader: "محمود حسن",
    traderId: "3",
    status: "shipped" as const,
    total: 320,
    createdAt: "2024-01-18",
    customer: {
      name: "أمل سعد",
      phone: "01123456789",
      address: "الإسكندرية، سموحة",
    },
    products: [
      { name: "تيشيرت قطني", quantity: 1, price: 125 },
      { name: "حقيبة قماش", quantity: 1, price: 195 },
    ],
    isDispute: true,
  },
  {
    id: "ORD-004",
    trader: "أحمد محمد",
    traderId: "1",
    status: "delivered" as const,
    total: 450,
    createdAt: "2024-01-17",
    customer: {
      name: "نور الدين",
      phone: "01087654321",
      address: "الجيزة، المهندسين",
    },
    products: [
      { name: "هودي شتوي", quantity: 2, price: 180 },
      { name: "تيشيرت قطني", quantity: 1, price: 125 },
    ],
    isDispute: false,
  },
  {
    id: "ORD-005",
    trader: "فاطمة علي",
    traderId: "2",
    status: "cancelled" as const,
    total: 125,
    createdAt: "2024-01-16",
    customer: {
      name: "ياسمين أحمد",
      phone: "01056789012",
      address: "القاهرة، النزهة",
    },
    products: [{ name: "تيشيرت قطني", quantity: 1, price: 125 }],
    isDispute: false,
  },
]

export default function OrdersPage() {
  const [orders, setOrders] = useState(extendedMockOrders)
  const [selectedOrder, setSelectedOrder] = useState<(typeof extendedMockOrders)[0] | null>(null)
  const [isOrderDrawerOpen, setIsOrderDrawerOpen] = useState(false)
  const [confirmModal, setConfirmModal] = useState<{
    open: boolean
    action: "dispute" | "resolve" | null
    orderId: string | null
  }>({ open: false, action: null, orderId: null })
  const [searchTerm, setSearchTerm] = useState("")
  const [traderFilter, setTraderFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [dateFilter, setDateFilter] = useState<string>("all")
  const { toast } = useToast()

  const handleOrderAction = (action: "dispute" | "resolve", orderId: string) => {
    setConfirmModal({ open: true, action, orderId })
  }

  const confirmAction = () => {
    if (!confirmModal.action || !confirmModal.orderId) return

    const actionLabels = {
      dispute: "تم تعليم الطلب كنزاع",
      resolve: "تم حل النزاع",
    }

    setOrders((prev) =>
      prev.map((order) =>
        order.id === confirmModal.orderId
          ? { ...order, isDispute: confirmModal.action === "dispute" ? true : false }
          : order,
      ),
    )

    toast({
      title: "تم تنفيذ الإجراء",
      description: actionLabels[confirmModal.action],
    })

    setConfirmModal({ open: false, action: null, orderId: null })
  }

  const viewOrderDetails = (order: (typeof extendedMockOrders)[0]) => {
    setSelectedOrder(order)
    setIsOrderDrawerOpen(true)
  }

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.trader.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTrader = traderFilter === "all" || order.trader === traderFilter
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    const matchesDate = dateFilter === "all" || order.createdAt.includes(dateFilter)
    return matchesSearch && matchesTrader && matchesStatus && matchesDate
  })

  const getStatusBadge = (status: string, isDispute: boolean) => {
    if (isDispute) {
      return (
        <Badge variant="outline" className="text-red-600 border-red-200">
          نزاع
        </Badge>
      )
    }

    const statusConfig = {
      pending: { label: "في الانتظار", className: "text-orange-600 border-orange-200" },
      confirmed: { label: "مؤكد", className: "text-blue-600 border-blue-200" },
      processing: { label: "قيد التجهيز", className: "text-purple-600 border-purple-200" },
      shipped: { label: "تم الشحن", className: "text-cyan-600 border-cyan-200" },
      delivered: { label: "تم التسليم", className: "text-green-600 border-green-200" },
      cancelled: { label: "ملغي", className: "text-gray-600 border-gray-200" },
    }
    const config = statusConfig[status as keyof typeof statusConfig]
    return (
      <Badge variant="outline" className={config.className}>
        {config.label}
      </Badge>
    )
  }

  const uniqueTraders = Array.from(new Set(orders.map((order) => order.trader)))

  const columns = [
    {
      key: "id",
      header: "رقم الطلب",
      render: (order: (typeof extendedMockOrders)[0]) => (
        <div className="font-mono text-sm font-medium">{order.id}</div>
      ),
    },
    {
      key: "trader",
      header: "التاجر",
      render: (order: (typeof extendedMockOrders)[0]) => (
        <div>
          <div className="font-medium">{order.trader}</div>
          <div className="text-sm text-muted-foreground">{order.customer.name}</div>
        </div>
      ),
    },
    {
      key: "status",
      header: "الحالة",
      render: (order: (typeof extendedMockOrders)[0]) => getStatusBadge(order.status, order.isDispute),
    },
    {
      key: "total",
      header: "الإجمالي",
      render: (order: (typeof extendedMockOrders)[0]) => <div className="font-medium">{order.total} جنيه</div>,
    },
    {
      key: "createdAt",
      header: "تاريخ الإنشاء",
      render: (order: (typeof extendedMockOrders)[0]) => <div className="text-sm">{order.createdAt}</div>,
    },
    {
      key: "actions",
      header: "الإجراءات",
      render: (order: (typeof extendedMockOrders)[0]) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => viewOrderDetails(order)}>
            <Eye className="h-4 w-4 ml-1" />
            عرض
          </Button>
          {order.isDispute ? (
            <Button
              size="sm"
              variant="outline"
              className="text-green-600 border-green-200 hover:bg-green-50 bg-transparent"
              onClick={() => handleOrderAction("resolve", order.id)}
            >
              حل النزاع
            </Button>
          ) : (
            <Button
              size="sm"
              variant="outline"
              className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
              onClick={() => handleOrderAction("dispute", order.id)}
            >
              <AlertTriangle className="h-4 w-4 ml-1" />
              نزاع
            </Button>
          )}
        </div>
      ),
    },
  ]

  const getConfirmationContent = () => {
    const actionLabels = {
      dispute: {
        title: "تعليم كنزاع",
        description: "هل أنت متأكد من تعليم هذا الطلب كنزاع؟ سيتم إشعار التاجر والعميل.",
        confirmText: "تعليم كنزاع",
      },
      resolve: {
        title: "حل النزاع",
        description: "هل أنت متأكد من حل هذا النزاع؟ سيتم إزالة علامة النزاع من الطلب.",
        confirmText: "حل النزاع",
      },
    }
    return confirmModal.action ? actionLabels[confirmModal.action] : null
  }

  const confirmContent = getConfirmationContent()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">إدارة الطلبات</h1>
        <p className="text-muted-foreground">مراقبة وإدارة جميع طلبات المنصة</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>قائمة الطلبات</span>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="text-red-600 border-red-200">
                {orders.filter((o) => o.isDispute).length} نزاع
              </Badge>
              <Badge variant="outline">{filteredOrders.length} طلب</Badge>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="البحث برقم الطلب، التاجر، أو العميل..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
            <Select value={traderFilter} onValueChange={setTraderFilter}>
              <SelectTrigger>
                <Filter className="h-4 w-4 ml-2" />
                <SelectValue placeholder="فلترة حسب التاجر" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع التجار</SelectItem>
                {uniqueTraders.map((trader) => (
                  <SelectItem key={trader} value={trader}>
                    {trader}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <Filter className="h-4 w-4 ml-2" />
                <SelectValue placeholder="فلترة حسب الحالة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الحالات</SelectItem>
                <SelectItem value="pending">في الانتظار</SelectItem>
                <SelectItem value="confirmed">مؤكد</SelectItem>
                <SelectItem value="processing">قيد التجهيز</SelectItem>
                <SelectItem value="shipped">تم الشحن</SelectItem>
                <SelectItem value="delivered">تم التسليم</SelectItem>
                <SelectItem value="cancelled">ملغي</SelectItem>
              </SelectContent>
            </Select>
            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger>
                <Calendar className="h-4 w-4 ml-2" />
                <SelectValue placeholder="فلترة حسب التاريخ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع التواريخ</SelectItem>
                <SelectItem value="2024-01-20">اليوم</SelectItem>
                <SelectItem value="2024-01-19">أمس</SelectItem>
                <SelectItem value="2024-01">هذا الشهر</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DataTable data={filteredOrders} columns={columns} emptyMessage="لا توجد طلبات" />
        </CardContent>
      </Card>

      <OrderDetailsDrawer order={selectedOrder} open={isOrderDrawerOpen} onOpenChange={setIsOrderDrawerOpen} />

      <ConfirmationModal
        open={confirmModal.open}
        onOpenChange={(open) => setConfirmModal((prev) => ({ ...prev, open }))}
        title={confirmContent?.title || ""}
        description={confirmContent?.description || ""}
        confirmText={confirmContent?.confirmText || "تأكيد"}
        onConfirm={confirmAction}
        variant={confirmModal.action === "dispute" ? "destructive" : "default"}
      />
    </div>
  )
}
