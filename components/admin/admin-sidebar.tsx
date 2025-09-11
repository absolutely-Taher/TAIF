"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { SITE_CONFIG } from "@/lib/constants"
import {
  LayoutDashboard,
  ShoppingCart,
  Settings,
  Shield,
  LogOut,
  Menu,
  X,
  UserCheck,
  Wallet,
  Package,
  Archive,
  Bell,
} from "lucide-react"

const navigation = [
  { name: "لوحة التحكم", href: "/admin", icon: LayoutDashboard },
  { name: "إدارة التجار", href: "/admin/traders", icon: UserCheck },
  { name: "الطلبات", href: "/admin/orders", icon: ShoppingCart },
  { name: "المنتجات", href: "/admin/products", icon: Package },
  { name: "المخزون", href: "/admin/stock", icon: Archive },
  { name: "المدفوعات", href: "/admin/payments", icon: Wallet },
  { name: "التنبيهات", href: "/admin/notifications", icon: Bell },
  { name: "الإعدادات", href: "/admin/settings", icon: Settings },
]

export function AdminSidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = () => {
    try {
      if (typeof window !== "undefined") {
        localStorage.removeItem("taif_session")
      }
    } finally {
      router.push("/auth/login")
    }
  }

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 right-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="h-10 w-10 p-0"
        >
          {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-40 w-64 bg-card border-l transform transition-transform duration-200 ease-in-out lg:translate-x-0",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-center border-b px-6">
            <Link href="/admin" className="flex items-center space-x-2 space-x-reverse">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive text-destructive-foreground font-heading font-bold">
                ط
              </div>
              <span className="font-heading text-lg font-bold text-foreground">{SITE_CONFIG.nameAr} - مدير</span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-4 py-6">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive
                      ? "bg-destructive text-destructive-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted",
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon
                    className={cn(
                      "ml-3 h-5 w-5 flex-shrink-0",
                      isActive ? "text-destructive-foreground" : "text-muted-foreground group-hover:text-foreground",
                    )}
                  />
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* Admin section */}
          <div className="border-t p-4">
            <div className="flex items-center space-x-3 space-x-reverse mb-4">
              <div className="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center">
                <Shield className="h-5 w-5 text-destructive" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">مدير النظام</p>
                <p className="text-xs text-muted-foreground truncate">صلاحيات كاملة</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground" onClick={handleLogout}>
              <LogOut className="ml-2 h-4 w-4" />
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  )
}
