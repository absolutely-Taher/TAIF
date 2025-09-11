import type React from "react"
import { TraderSidebar } from "@/components/trader/trader-sidebar"
import { TraderHeader } from "@/components/trader/trader-header"
import { DashboardPatternBackground } from "@/components/shared/dashboard-pattern-background"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"

export default function TraderLayout({ children }: { children: React.ReactNode }) {
  // Lightweight guard (client session is in localStorage; we cannot read it on server).
  // We can still keep layout as-is and rely on client pages to redirect if needed.
  return (
    <div className="min-h-screen bg-background">
      <TraderSidebar />
      <div className="lg:pr-64">
        <TraderHeader />
        <DashboardPatternBackground color="green">
          <main className="py-6">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
          </main>
        </DashboardPatternBackground>
      </div>
    </div>
  )
}
