import { AdminWalletStats } from "@/components/admin/admin-wallet-stats"
import { WalletOverview } from "@/components/admin/wallet-overview"
import { WithdrawalRequests } from "@/components/admin/withdrawal-requests"
import { WalletTransactions } from "@/components/admin/wallet-transactions"

export default function AdminWalletsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">إدارة المحافظ</h1>
        <p className="text-muted-foreground">مراقبة وإدارة محافظ التجار والمعاملات المالية</p>
      </div>

      <AdminWalletStats />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WithdrawalRequests />
        <WalletOverview />
      </div>

      <WalletTransactions />
    </div>
  )
}
