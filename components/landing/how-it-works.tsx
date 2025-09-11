"use client"

import { Card, CardContent } from "@/components/ui/card"
import { UserPlus, Palette, Package, TrendingUp, ArrowRight } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

const steps = [
  {
    icon: UserPlus,
    step: "1",
    title: "سجل حسابك",
    description: "سجل كتاجر جديد وانتظر موافقة الإدارة عشان تبدأ البيع",
    color: "#059669",
  },
  {
    icon: Palette,
    step: "2",
    title: "اختار المنتج",
    description: "تصفح مكتبة المنتجات واختار اللي عايز تبيعه من هوديز وتيشيرتات",
    color: "#059669",
  },
  {
    icon: Package,
    step: "3",
    title: "حط تصميمك",
    description: "ارفع تصميمك أو اختار من التصميمات الجاهزة وحدد السعر",
    color: "#059669",
  },
  {
    icon: TrendingUp,
    step: "4",
    title: "ابدأ الكسب",
    description: "اعمل طلبات لعملائك واكسب ربحك من كل قطعة تتباع",
    color: "#059669",
  },
]

export function HowItWorks() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  const isDark = mounted && theme === 'dark'
  
  return (
    <section 
      id="how-it-works" 
      className="py-20 sm:py-32 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium mb-6" style={{ backgroundColor: '#059669', color: 'white' }}>
            <span>كيفية العمل</span>
          </div>
          <h2 
            className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl transition-colors duration-300 text-foreground"
          >
            إزاي يشتغل؟
          </h2>
          <p 
            className="mt-6 text-xl leading-8 transition-colors duration-300 text-muted-foreground"
          >
            أربع خطوات بسيطة عشان تبدأ تكسب فلوس من الميرش
          </p>
        </div>

        <div className="mx-auto mt-20 grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <Card 
                className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group-hover:scale-105"
                style={{ 
                  backgroundColor: mounted ? (isDark ? '#1e293b' : 'white') : 'white',
                  border: `2px solid ${step.color}20`
                }}
              >
                <CardContent className="p-8 text-center relative">
                  {/* Step number background */}
                  <div 
                    className="absolute -top-4 left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white shadow-lg"
                    style={{ backgroundColor: step.color }}
                  >
                    {step.step}
                  </div>

                  {/* Icon container */}
                  <div 
                    className="mx-auto flex h-20 w-20 items-center justify-center rounded-full mb-6 transition-all duration-300 group-hover:scale-110"
                    style={{ 
                      backgroundColor: `${step.color}15`,
                      border: `2px solid ${step.color}30`
                    }}
                  >
                    <step.icon 
                      className="h-10 w-10 transition-colors duration-300" 
                      style={{ color: step.color }}
                    />
                  </div>

                  <h3 
                    className="font-heading text-xl font-bold mb-4 transition-colors duration-300"
                    style={{ color: mounted ? (isDark ? '#f1f5f9' : '#10182b') : '#10182b' }}
                  >
                    {step.title}
                  </h3>
                  <p 
                    className="text-sm leading-relaxed transition-colors duration-300"
                    style={{ color: mounted ? (isDark ? '#cbd5e1' : '#64748b') : '#64748b' }}
                  >
                    {step.description}
                  </p>
                </CardContent>
              </Card>

              {/* Connector arrow */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 z-10 transform -translate-y-1/2">
                  <div 
                    className="flex items-center justify-center w-8 h-8 rounded-full shadow-lg"
                    style={{ backgroundColor: step.color }}
                  >
                    <ArrowRight className="h-4 w-4 text-white" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-16 text-center">
          <div 
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 cursor-pointer"
            style={{ 
              backgroundColor: '#059669', 
              color: 'white',
              boxShadow: '0 4px 14px 0 rgba(5, 150, 105, 0.3)'
            }}
          >
            <span>ابدأ رحلتك الآن</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </section>
  )
}
