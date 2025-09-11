"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bell, Search, Plus, Moon, Sun } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { mockNotifications } from "@/lib/mock-data"

export function TraderHeader() {
  const { theme, setTheme } = useTheme()
  const isDark = theme === 'dark'
  const [notifications, setNotifications] = useState(mockNotifications)

  useEffect(() => {
    if (typeof window === "undefined") return
    const raw = localStorage.getItem("taif_admin_notifications")
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) setNotifications(parsed)
      } catch {}
    }
  }, [])

  const unreadCount = notifications.length

  return (
    <header className="bg-background border-b lg:border-r-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Search */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="البحث في المنتجات والطلبات..." className="pr-10" />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4 space-x-reverse">
            {/* Theme Toggle */}
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className="p-2"
            >
              {isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            <Button size="sm" asChild>
              <Link href="/trader/products/new">
                <Plus className="ml-2 h-4 w-4" />
                إضافة منتج
              </Link>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -left-1 h-4 w-4 rounded-full bg-destructive text-xs text-destructive-foreground flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" side="bottom" sideOffset={6} alignOffset={0} avoidCollisions={false} className="w-96 p-0 overflow-hidden">
                <div className="px-3 py-2 flex items-center justify-between">
                  <DropdownMenuLabel className="p-0">التنبيهات</DropdownMenuLabel>
                  <span className="text-xs text-muted-foreground">{unreadCount} جديد</span>
                </div>
                <DropdownMenuSeparator />
                {notifications.length === 0 ? (
                  <div className="px-3 py-6 text-center text-muted-foreground text-sm">لا توجد تنبيهات</div>
                ) : (
                  <div className="max-h-80 overflow-y-auto py-1">
                    {notifications.slice(0, 10).map((n) => {
                      const audienceMap: Record<string, string> = { all: "الكل", approved: "المعتمدون", pending: "قيد المراجعة" }
                      return (
                        <DropdownMenuItem key={n.id} className="px-3 py-2.5">
                          <div className="flex w-full items-start gap-3">
                            <div className="mt-0.5 h-2.5 w-2.5 rounded-full bg-primary/70 flex-shrink-0"></div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-medium truncate">{n.title}</span>
                                <span className="text-[10px] text-muted-foreground whitespace-nowrap">{n.sentAt}</span>
                              </div>
                              <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{n.content}</p>
                              <div className="mt-1 flex items-center gap-2">
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                                  الجمهور: {audienceMap[n.audience as keyof typeof audienceMap] || n.audience}
                                </span>
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-900/40">
                                  {n.status === "sent" ? "مرسلة" : n.status}
                                </span>
                              </div>
                            </div>
                          </div>
                        </DropdownMenuItem>
                      )
                    })}
                  </div>
                )}
                <DropdownMenuSeparator />
                <div className="px-3 py-2 flex items-center justify-between">
                  <Link href="/trader/notifications" className="text-sm text-primary hover:underline">عرض كل التنبيهات</Link>
                  <Link href="/trader/settings" className="text-xs text-muted-foreground hover:text-foreground">إعدادات</Link>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  )
}
