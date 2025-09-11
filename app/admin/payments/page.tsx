"use client"

import { useEffect, useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DataTable } from "@/components/shared/data-table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { mockWithdrawals } from "@/lib/mock-data"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, Filter, Search, Check, X, Wallet } from "lucide-react"

type Withdrawal = (typeof mockWithdrawals)[0]
type WithdrawalStatus = "pending" | "approved" | "rejected"
type LocalWithdrawal = Omit<Withdrawal, "status"> & { status: WithdrawalStatus }

export default function PaymentsPage() {
  const [withdrawals, setWithdrawals] = useState<LocalWithdrawal[]>(
    mockWithdrawals.map((w) => ({ ...w, status: w.status as WithdrawalStatus })),
  )
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [search, setSearch] = useState("")
  const { toast } = useToast()

  const filtered = useMemo(() => {
    return withdrawals.filter((w) => {
      const matchesStatus = statusFilter === "all" || w.status === statusFilter
      const matchesSearch =
        w.id.toLowerCase().includes(search.toLowerCase()) ||
        w.trader.toLowerCase().includes(search.toLowerCase()) ||
        w.wallet.toLowerCase().includes(search.toLowerCase())
      return matchesStatus && matchesSearch
    })
  }, [withdrawals, statusFilter, search])

  const updateStatus = (id: string, status: WithdrawalStatus) => {
    setWithdrawals((prev) => {
      const next = prev.map((w) => (w.id === id ? { ...w, status } : w))
      if (typeof window !== "undefined") {
        localStorage.setItem("taif_withdrawals", JSON.stringify(next))
      }
      return next
    })
    toast({ title: "تم تحديث الحالة", description: status === "approved" ? "تمت الموافقة على السحب" : "تم رفض السحب" })
  }

  // Load persisted withdrawals
  useEffect(() => {
    if (typeof window === "undefined") return
    const raw = localStorage.getItem("taif_withdrawals")
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) setWithdrawals(parsed)
      } catch {}
    }
  }, [])

  const exportCsv = () => {
    const headers = [
      "رقم الطلب",
      "التاجر",
      "المبلغ (EGP)",
      "المحفظة",
      "رقم المحفظة",
      "الحالة",
      "التاريخ",
    ]
    const rows = filtered.map((w) => [w.id, w.trader, String(w.amount), w.wallet, w.walletNumber, w.status, w.requestDate])
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n")
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `withdrawals-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const columns = [
    {
      key: "id",
      header: "رقم الطلب",
      render: (w: LocalWithdrawal) => <span className="font-mono text-sm">{w.id}</span>,
    },
    { key: "trader", header: "التاجر" },
    {
      key: "amount",
      header: "المبلغ",
      render: (w: LocalWithdrawal) => <span className="font-medium">{w.amount} جنيه</span>,
    },
    { key: "wallet", header: "المحفظة" },
    { key: "walletNumber", header: "رقم المحفظة" },
    {
      key: "status",
      header: "الحالة",
      render: (w: LocalWithdrawal) => {
        const map: Record<string, { label: string; className: string }> = {
          pending: { label: "في الانتظار", className: "text-orange-600 border-orange-200" },
          approved: { label: "مقبول", className: "text-green-600 border-green-200" },
          rejected: { label: "مرفوض", className: "text-red-600 border-red-200" },
        }
        const m = map[w.status]
        return (
          <Badge variant="outline" className={m.className}>
            {m.label}
          </Badge>
        )
      },
    },
    { key: "requestDate", header: "التاريخ" },
    {
      key: "actions",
      header: "الإجراءات",
      render: (w: LocalWithdrawal) => (
        <div className="flex items-center gap-2">
          {w.status === "pending" && (
            <>
              <Button size="sm" variant="outline" className="text-green-600 border-green-200" onClick={() => updateStatus(w.id, "approved")}>
                <Check className="h-4 w-4 ml-1" /> موافقة
              </Button>
              <Button size="sm" variant="outline" className="text-red-600 border-red-200" onClick={() => updateStatus(w.id, "rejected")}>
                <X className="h-4 w-4 ml-1" /> رفض
              </Button>
            </>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">المدفوعات</h1>
        <p className="text-muted-foreground">طلبات السحب، العمولات، وتقارير CSV</p>
      </div>

      <Tabs defaultValue="withdrawals" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="withdrawals" className="flex items-center gap-2">
            <Wallet className="h-4 w-4" /> طلبات السحب
          </TabsTrigger>
          <TabsTrigger value="commissions">عمولات المنصة</TabsTrigger>
          <TabsTrigger value="exports">تصدير التقارير</TabsTrigger>
        </TabsList>

        <TabsContent value="withdrawals" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>طلبات السحب</span>
                <Badge variant="outline" className="text-orange-600 border-orange-200">
                  {withdrawals.filter((w) => w.status === "pending").length} في الانتظار
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input placeholder="بحث بالرقم، التاجر، المحفظة" value={search} onChange={(e) => setSearch(e.target.value)} className="pr-10" />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <Filter className="h-4 w-4 ml-2" />
                    <SelectValue placeholder="فلترة حسب الحالة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">جميع الحالات</SelectItem>
                    <SelectItem value="pending">في الانتظار</SelectItem>
                    <SelectItem value="approved">مقبول</SelectItem>
                    <SelectItem value="rejected">مرفوض</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" onClick={exportCsv}>
                  <Download className="h-4 w-4 ml-1" /> تصدير CSV
                </Button>
              </div>

              <DataTable data={filtered as any} columns={columns as any} emptyMessage="لا توجد طلبات" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="commissions">
          <Card>
            <CardHeader>
              <CardTitle>ملخص العمولات</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">عرض موك لعمولات المنصة حسب الفترات.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exports">
          <Card>
            <CardHeader>
              <CardTitle>تصدير التقارير</CardTitle>
            </CardHeader>
            <CardContent>
              <Button>
                <Download className="h-4 w-4 ml-1" /> تصدير CSV للمدفوعات
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}


