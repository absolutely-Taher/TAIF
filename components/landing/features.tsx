"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Store, Package, CreditCard, BarChart3, Shield, Headphones, Smartphone, Globe } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

const features = [
  {
    icon: Package,
    title: "بدون حد أدنى",
    description: "ابدأ بيع الميرش من غير ما تشيل هم المخزون أو الحد الأدنى للطلبات",
    color: "#059669",
  },
  {
    icon: CreditCard,
    title: "أرباح لحظية",
    description: "اكسب فلوس من كل قطعة تتباع واستلم أرباحك في محفظتك فوراً",
    color: "#059669",
  },
  {
    icon: Shield,
    title: "خامات عالية الجودة",
    description: "كل المنتجات مطبوعة على خامات ممتازة تضمن رضا العملاء",
    color: "#059669",
  },
  {
    icon: Smartphone,
    title: "سهل الاستخدام",
    description: "واجهة بسيطة وسهلة تخليك تدير شغلك من الموبايل أو الكمبيوتر",
    color: "#059669",
  },
  {
    icon: BarChart3,
    title: "تقارير مفصلة",
    description: "تابع مبيعاتك وأرباحك بتقارير واضحة ومفهومة",
    color: "#059669",
  },
  {
    icon: Headphones,
    title: "دعم فني مصري",
    description: "فريق دعم مصري متاح على واتساب لمساعدتك في أي وقت",
    color: "#059669",
  },
  {
    icon: Store,
    title: "تصميمات جاهزة",
    description: "مكتبة ضخمة من التصميمات الجاهزة أو ارفع تصميمك الخاص",
    color: "#059669",
  },
  {
    icon: Globe,
    title: "توصيل لكل مصر",
    description: "نوصل منتجاتك لعملائك في كل محافظات مصر",
    color: "#059669",
  },
]

export function Features() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  const isDark = mounted && theme === 'dark'
  
  return (
    <section 
      id="features" 
      className="py-20 sm:py-32 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium mb-6" style={{ backgroundColor: '#059669', color: 'white' }}>
              <span>المميزات</span>
            </div>
            <h2 
              className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl transition-colors duration-300 text-foreground"
            >
              ليه تختار طيف؟
            </h2>
            <p 
              className="mt-6 text-xl leading-8 transition-colors duration-300 text-muted-foreground"
            >
              كل اللي محتاجه عشان تبدأ بيع الميرش وتكسب فلوس
            </p>
          </div>

        <div className="mx-auto mt-20 grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 border-0"
              style={{ 
                backgroundColor: mounted ? (isDark ? '#1e293b' : 'white') : 'white',
                boxShadow: mounted ? (isDark 
                  ? '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)'
                  : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                ) : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
              }}
            >
              <CardContent className="p-8 text-center relative">
                {/* Icon container */}
                <div 
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl mb-6 transition-all duration-300 group-hover:scale-110"
                  style={{ 
                    backgroundColor: `${feature.color}15`,
                    border: `2px solid ${feature.color}30`
                  }}
                >
                  <feature.icon 
                    className="h-8 w-8 transition-colors duration-300" 
                    style={{ color: feature.color }}
                  />
                </div>

                <h3 
                  className="font-heading text-xl font-bold mb-4 transition-colors duration-300"
                  style={{ color: mounted ? (isDark ? '#f1f5f9' : '#10182b') : '#10182b' }}
                >
                  {feature.title}
                </h3>
                <p 
                  className="text-sm leading-relaxed transition-colors duration-300"
                  style={{ color: mounted ? (isDark ? '#cbd5e1' : '#64748b') : '#64748b' }}
                >
                  {feature.description}
                </p>

                {/* Hover effect overlay */}
                <div 
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                  style={{ backgroundColor: feature.color }}
                />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-16 text-center">
          <div 
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-medium transition-all duration-300 hover:scale-105 cursor-pointer"
            style={{ 
              backgroundColor: '#059669', 
              color: 'white',
              boxShadow: '0 4px 14px 0 rgba(5, 150, 105, 0.3)'
            }}
          >
            <span>ابدأ رحلتك الآن</span>
            <Store className="h-5 w-5" />
          </div>
        </div>
      </div>
    </section>
  )
}
