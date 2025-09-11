"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { mockSettings } from "@/lib/mock-data"
import { Plus, Trash } from "lucide-react"

type Fee = { governorate: string; fee: number }

export default function SettingsPage() {
  const [commission, setCommission] = useState<number>(mockSettings.commissionRate)
  const [fees, setFees] = useState<Fee[]>(mockSettings.shippingFees)
  const [terms, setTerms] = useState<string>(mockSettings.termsAndConditions)
  const { toast } = useToast()

  const addFee = () => setFees((p) => [...p, { governorate: "", fee: 0 }])
  const removeFee = (i: number) => setFees((p) => p.filter((_, idx) => idx !== i))
  const updateFee = (i: number, key: keyof Fee, val: string) =>
    setFees((p) => p.map((f, idx) => (idx === i ? { ...f, [key]: key === "fee" ? Number(val || 0) : val } : f)))

  const save = () => {
    // mock save + localStorage optional persistence
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "taif_admin_settings",
        JSON.stringify({ commissionRate: commission, shippingFees: fees, termsAndConditions: terms }),
      )
    }
    toast({ title: "تم الحفظ", description: "تم حفظ إعدادات النظام بنجاح" })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">الإعدادات</h1>
        <p className="text-muted-foreground">نسبة العمولة، رسوم الشحن، الشروط والأحكام</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>نسبة عمولة المنصة</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-3">
            <Input type="number" value={commission} onChange={(e) => setCommission(Number(e.target.value || 0))} className="w-40" />
            <Badge variant="outline">{commission}%</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>رسوم الشحن حسب المحافظة</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {fees.map((f, i) => (
            <div key={i} className="grid grid-cols-1 md:grid-cols-6 gap-3 items-center">
              <Input placeholder="المحافظة" value={f.governorate} onChange={(e) => updateFee(i, "governorate", e.target.value)} className="md:col-span-3" />
              <Input type="number" placeholder="الرسوم بالجنيه" value={f.fee} onChange={(e) => updateFee(i, "fee", e.target.value)} className="md:col-span-2" />
              <Button variant="outline" className="text-red-600 border-red-200" onClick={() => removeFee(i)}>
                <Trash className="h-4 w-4 ml-1" /> حذف
              </Button>
            </div>
          ))}
          <Button variant="outline" onClick={addFee}>
            <Plus className="h-4 w-4 ml-1" /> إضافة محافظة
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>الشروط والأحكام</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Textarea value={terms} onChange={(e) => setTerms(e.target.value)} rows={8} />
          <Button onClick={save}>حفظ</Button>
        </CardContent>
      </Card>
    </div>
  )
}


