import type React from "react"
import { TraderSidebar } from "@/components/trader/trader-sidebar"
import { TraderHeader } from "@/components/trader/trader-header"

export default function TraderLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <TraderSidebar />
      <div className="lg:pr-64">
        <TraderHeader />
        <main className="py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
        </main>
      </div>
    </div>
  )
}
