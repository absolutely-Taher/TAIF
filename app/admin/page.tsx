import { AdminStats } from "@/components/admin/admin-stats"
import { AdminDashboardInbox } from "@/components/admin/admin-dashboard-inbox"
import { AdminCharts } from "@/components/admin/admin-charts"
import { PendingTraders } from "@/components/admin/pending-traders"
import { RecentActivity } from "@/components/admin/recent-activity"

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">لوحة تحكم المدير</h1>
        <p className="text-muted-foreground">نظرة شاملة على منصة طائف</p>
      </div>

      <AdminStats />

      <AdminCharts />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AdminDashboardInbox />
        <RecentActivity />
      </div>

      <PendingTraders />
    </div>
  )
}
