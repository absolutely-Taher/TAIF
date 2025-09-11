"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { DataTable } from "@/components/shared/data-table"
import { useToast } from "@/hooks/use-toast"
import { mockNotifications } from "@/lib/mock-data"
import { Send, Search, Filter } from "lucide-react"

type NotificationItem = (typeof mockNotifications)[0]

export default function NotificationsPage() {
  const [history, setHistory] = useState(mockNotifications)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [audience, setAudience] = useState("all")
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const { toast } = useToast()

  const send = () => {
    if (!title.trim() || !content.trim()) {
      toast({ title: "خطأ", description: "من فضلك املأ العنوان والنص" })
      return
    }
    const item: NotificationItem = {
      id: String(history.length + 1),
      title,
      content,
      audience: audience as any,
      sentAt: new Date().toISOString().slice(0, 10),
      status: "sent",
    }
    setHistory((prev) => [item, ...prev])
    setTitle("")
    setContent("")
    setAudience("all")
    toast({ title: "تم الإرسال", description: "تم إرسال التنبيه للتجار" })
  }

  const filtered = useMemo(() => {
    return history.filter((n) => {
      const m1 = statusFilter === "all" || n.status === statusFilter
      const m2 =
        n.title.toLowerCase().includes(search.toLowerCase()) || n.content.toLowerCase().includes(search.toLowerCase())
      return m1 && m2
    })
  }, [history, statusFilter, search])

  const columns = [
    { key: "title", header: "العنوان" },
    { key: "content", header: "النص" },
    {
      key: "audience",
      header: "الجمهور",
      render: (n: NotificationItem) => {
        const map: Record<string, string> = { all: "كل التجار", approved: "المعتمدون", pending: "في الانتظار" }
        return map[n.audience as keyof typeof map] || n.audience
      },
    },
    { key: "sentAt", header: "التاريخ" },
    {
      key: "status",
      header: "الحالة",
      render: (n: NotificationItem) => (
        <Badge variant="outline" className="text-green-600 border-green-200">
          {n.status === "sent" ? "مرسلة" : n.status}
        </Badge>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">التنبيهات</h1>
        <p className="text-muted-foreground">إرسال تنبيهات للتجار وإدارة السجل</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>إرسال تنبيه</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input placeholder="عنوان التنبيه" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Textarea placeholder="نص التنبيه" value={content} onChange={(e) => setContent(e.target.value)} />
          <div className="flex items-center gap-4">
            <Select value={audience} onValueChange={setAudience}>
              <SelectTrigger className="w-56">
                <SelectValue placeholder="الجمهور" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">كل التجار</SelectItem>
                <SelectItem value="approved">المعتمدون</SelectItem>
                <SelectItem value="pending">في الانتظار</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={send}>
              <Send className="h-4 w-4 ml-1" /> إرسال
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>السجل</span>
            <Badge variant="outline">{filtered.length} تنبيه</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input placeholder="بحث في العنوان أو النص" value={search} onChange={(e) => setSearch(e.target.value)} className="pr-10" />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <Filter className="h-4 w-4 ml-2" />
                <SelectValue placeholder="فلترة حسب الحالة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الحالات</SelectItem>
                <SelectItem value="sent">مرسلة</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DataTable data={filtered} columns={columns} emptyMessage="لا توجد تنبيهات" />
        </CardContent>
      </Card>
    </div>
  )
}


