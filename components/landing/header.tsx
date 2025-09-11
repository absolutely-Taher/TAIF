"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { SITE_CONFIG } from "@/lib/constants"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  const navigation = [
    { name: "الرئيسية", href: "/" },
    { name: "المنتجات", href: "/products" },
    { name: "إزاي يشتغل", href: "#how-it-works" },
    { name: "الأسئلة الشائعة", href: "#faq" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur supports-[backdrop-filter]:bg-background/60" style={{ backgroundColor: 'transparent' }}>
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 space-x-reverse">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg font-heading font-bold" style={{ backgroundColor: '#059669', color: 'white' }}>
              ط
            </div>
            <span className="font-heading text-xl font-bold text-white">{SITE_CONFIG.nameAr}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 space-x-reverse">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium transition-colors hover:opacity-80 text-white"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4 space-x-reverse">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="h-9 w-9 p-0"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">تبديل المظهر</span>
            </Button>

            <div className="hidden md:flex items-center space-x-2 space-x-reverse">
              <Button variant="ghost" size="sm" asChild className="text-white hover:bg-white/10">
                <Link href="/login">تسجيل الدخول</Link>
              </Button>
              <Button size="sm" asChild style={{ backgroundColor: '#059669', color: 'white' }}>
                <Link href="/signup">إنشاء حساب</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden h-9 w-9 p-0"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span className="sr-only">فتح القائمة</span>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4 bg-black/20 backdrop-blur-sm" style={{ borderColor: 'rgba(255,255,255,0.2)' }}>
            <nav className="flex flex-col space-y-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium transition-colors hover:opacity-80 text-white"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.2)' }}>
                <Button variant="ghost" size="sm" asChild className="text-white hover:bg-white/10">
                  <Link href="/login">تسجيل الدخول</Link>
                </Button>
                <Button size="sm" asChild style={{ backgroundColor: '#059669', color: 'white' }}>
                  <Link href="/signup">إنشاء حساب</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
