import { OrderDetails } from "@/components/trader/order-details"
import { OrderActions } from "@/components/trader/order-actions"
import { OrderTimeline } from "@/components/trader/order-timeline"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 space-x-reverse">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/trader/orders">
              <ArrowRight className="ml-2 h-4 w-4" />
              العودة للطلبات
            </Link>
          </Button>
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">طلب #{params.id}</h1>
            <p className="text-muted-foreground">تفاصيل الطلب وإدارته</p>
          </div>
        </div>
        <OrderActions orderId={params.id} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <OrderDetails orderId={params.id} />
        </div>
        <div>
          <OrderTimeline orderId={params.id} />
        </div>
      </div>
    </div>
  )
}
