"use client"

import { LoginForm } from "@/components/auth/login-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { SITE_CONFIG } from "@/lib/constants"
import { PatternBackground } from "@/components/landing/pattern-background"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"

export default function LoginPage() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-background" dir="auto">
      <PatternBackground>
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            {/* Header with Logo and Theme Toggle */}
            <div className="flex items-center justify-between mb-8">
              <div className="text-center flex-1">
                <Link href="/" className="inline-flex items-center space-x-2 space-x-reverse">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-heading font-bold text-lg">
                    ط
                  </div>
                  <span className="font-heading text-2xl font-bold text-foreground">{SITE_CONFIG.nameAr}</span>
                </Link>
              </div>
              
              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="h-10 w-10 p-0 rounded-full hover:bg-muted/50 transition-colors duration-200"
              >
                {theme === "dark" ? (
                  <Sun className="h-5 w-5 text-foreground" />
                ) : (
                  <Moon className="h-5 w-5 text-foreground" />
                )}
              </Button>
            </div>

            <Card className="shadow-lg border-0 backdrop-blur-sm bg-white/90 dark:bg-gray-900/90">
              <CardHeader className="text-center">
                <CardTitle className="font-heading text-2xl">تسجيل الدخول</CardTitle>
                <CardDescription>ادخل بياناتك للوصول إلى حسابك</CardDescription>
              </CardHeader>
              <CardContent>
                <LoginForm />
                <div className="mt-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    ليس لديك حساب؟{" "}
                    <Link href="/auth/register" className="text-primary hover:underline font-medium">
                      سجل كتاجر جديد
                    </Link>
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="mt-6 text-center">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
                العودة إلى الصفحة الرئيسية
              </Link>
            </div>
          </div>
        </div>
      </PatternBackground>
    </div>
  )
}
