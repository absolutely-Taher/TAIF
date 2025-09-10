import { OrdersTable } from "@/components/trader/orders-table"
import { OrdersFilters } from "@/components/trader/orders-filters"
import { OrdersStats } from "@/components/trader/orders-stats"

export default function TraderOrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">إدارة الطلبات</h1>
          <p className="text-muted-foreground">تتبع وإدارة جميع طلباتك</p>
        </div>
      </div>

      <OrdersStats />
      <OrdersFilters />
      <OrdersTable />
    </div>
  )
}
