"use client"

import { useState, useEffect } from "react"
import { TraderStats } from "@/components/trader/trader-stats"
import { RecentOrders } from "@/components/trader/recent-orders"
import { ProductsOverview } from "@/components/trader/products-overview"
import { WalletOverview } from "@/components/trader/wallet-overview"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus, Package, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export default function TraderDashboard() {
  const searchParams = useSearchParams()
  const [isPending, setIsPending] = useState(false)

  useEffect(() => {
    // Check if trader account is pending
    const state = searchParams.get("state")
    setIsPending(state === "pending")
  }, [searchParams])

  return (
    <div className="space-y-6" dir="auto">
      {isPending && (
        <Alert className="border-yellow-200 bg-yellow-50 dark:bg-yellow-950 dark:border-yellow-800">
          <AlertTriangle className="h-4 w-4 text-yellow-600" />
          <AlertDescription className="text-yellow-800 dark:text-yellow-200">
            حسابك معلّق لحين موافقة الإدارة. هتقدر تتصفح المنتجات بس مش هتقدر تبيع لحد ما يتم الموافقة على حسابك.
          </AlertDescription>
        </Alert>
      )}

      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">لوحة التحكم</h1>
        <p className="text-muted-foreground">أهلاً بيك في لوحة تحكم التاجر</p>
      </div>

      <TraderStats isPending={isPending} />

      <div className="flex flex-col sm:flex-row gap-4">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div>
                <Button size="lg" disabled={isPending} className="w-full sm:w-auto" asChild={!isPending}>
                  {isPending ? (
                    <>
                      <Plus className="ml-2 h-4 w-4" />
                      إنشاء طلب جديد
                    </>
                  ) : (
                    <Link href="/trader/orders/create">
                      <Plus className="ml-2 h-4 w-4" />
                      إنشاء طلب جديد
                    </Link>
                  )}
                </Button>
              </div>
            </TooltipTrigger>
            {isPending && (
              <TooltipContent>
                <p>غير متاح لحين موافقة الإدارة</p>
              </TooltipContent>
            )}
          </Tooltip>
        </TooltipProvider>

        <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent" asChild>
          <Link href="/trader/products">
            <Package className="ml-2 h-4 w-4" />
            تصفح المنتجات
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <RecentOrders isPending={isPending} />
          <ProductsOverview />
        </div>

        <div className="space-y-6">
          <WalletOverview />

          {/* Quick Info Sidebar */}
          <div className="space-y-4">
            {/* Shipping Prices */}
            <div className="bg-card border rounded-lg p-4">
              <h3 className="font-heading text-lg font-semibold mb-3">أسعار الشحن</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">القاهرة والجيزة:</span>
                  <span className="font-medium">25 جنيه</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">الإسكندرية:</span>
                  <span className="font-medium">30 جنيه</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">باقي المحافظات:</span>
                  <span className="font-medium">35 جنيه</span>
                </div>
              </div>
            </div>

            {/* Materials Info */}
            <div className="bg-card border rounded-lg p-4">
              <h3 className="font-heading text-lg font-semibold mb-3">الخامات المتاحة</h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-center">
                  <div className="w-full h-16 bg-gray-200 rounded-lg mb-2"></div>
                  <span className="text-xs text-muted-foreground">قطن 100%</span>
                </div>
                <div className="text-center">
                  <div className="w-full h-16 bg-gray-300 rounded-lg mb-2"></div>
                  <span className="text-xs text-muted-foreground">بولي كوتن</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
