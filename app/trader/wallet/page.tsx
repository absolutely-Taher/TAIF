"use client"

import { WalletBalance } from "@/components/trader/wallet-balance"
import { WalletStats } from "@/components/trader/wallet-stats"
import { TransactionHistory } from "@/components/trader/transaction-history"
import { WithdrawalSection } from "@/components/trader/withdrawal-section"
import { DisabledActionOverlay } from "@/components/shared/disabled-action-overlay"
import { useEffect, useState } from "react"

export default function TraderWalletPage() {
  const [isPending, setIsPending] = useState(false)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const raw = localStorage.getItem("taif_session")
      if (raw) {
        try {
          const s = JSON.parse(raw)
          setIsPending(s?.role === "trader" && s?.status === "pending")
        } catch {}
      }
    }
  }, [])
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
          <DisabledActionOverlay disabled={isPending}>
            <WithdrawalSection />
          </DisabledActionOverlay>
        </div>
      </div>
    </div>
  )
}
