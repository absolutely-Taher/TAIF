import { RegisterForm } from "@/components/auth/register-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { SITE_CONFIG } from "@/lib/constants"
import { PatternBackground } from "@/components/landing/pattern-background"

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-background" dir="auto">
      <PatternBackground>
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-2xl">
            {/* Logo */}
            <div className="text-center mb-8">
              <Link href="/" className="inline-flex items-center space-x-2 space-x-reverse">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-heading font-bold text-lg">
                  ط
                </div>
                <span className="font-heading text-2xl font-bold text-foreground">{SITE_CONFIG.nameAr}</span>
              </Link>
            </div>

            <Card className="shadow-lg border-0 backdrop-blur-sm bg-white/90 dark:bg-gray-900/90">
              <CardHeader className="text-center">
                <CardTitle className="font-heading text-2xl">إنشاء حساب تاجر</CardTitle>
                <CardDescription>سجل دلوقتي وابدأ بيع الميرش واكسب فلوس</CardDescription>
              </CardHeader>
              <CardContent>
                <RegisterForm />
                <div className="mt-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    عندك حساب خلاص؟{" "}
                    <Link href="/login" className="text-primary hover:underline font-medium">
                      تسجيل الدخول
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
