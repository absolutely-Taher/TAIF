"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bell, Search, AlertTriangle, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function AdminHeader() {
  const { theme, setTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <header className="bg-background border-b lg:border-r-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Search */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="البحث في التجار والطلبات..." className="pr-10" />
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

            <Button variant="outline" size="sm" className="text-orange-600 border-orange-200 bg-transparent">
              <AlertTriangle className="ml-2 h-4 w-4" />5 تجار في الانتظار
            </Button>

            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -left-1 h-4 w-4 rounded-full bg-destructive text-xs text-destructive-foreground flex items-center justify-center">
                8
              </span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
