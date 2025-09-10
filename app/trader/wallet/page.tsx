import { WalletBalance } from "@/components/trader/wallet-balance"
import { WalletStats } from "@/components/trader/wallet-stats"
import { TransactionHistory } from "@/components/trader/transaction-history"
import { WithdrawalSection } from "@/components/trader/withdrawal-section"

export default function TraderWalletPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">المحفظة المالية</h1>
        <p className="text-muted-foreground">إدارة أرباحك ومعاملاتك المالية</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <WalletBalance />
          <TransactionHistory />
        </div>
        <div className="space-y-6">
          <WalletStats />
          <WithdrawalSection />
        </div>
      </div>
    </div>
  )
}
