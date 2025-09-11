"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useTheme } from "next-themes"
import { useEffect, useState, useRef } from "react"

const stats = [
  {
    value: 1200,
    prefix: "+",
    suffix: "",
    label: "تاجر نشط",
    description: "ينمو يومياً",
  },
  {
    value: 75000,
    prefix: "+",
    suffix: "",
    label: "منتج متاح",
    description: "في جميع الفئات",
  },
  {
    value: 150000,
    prefix: "+",
    suffix: "",
    label: "طلب مكتمل",
    description: "بنجاح",
  },
  {
    value: 98,
    prefix: "",
    suffix: "%",
    label: "رضا العملاء",
    description: "تقييم ممتاز",
  },
  {
    value: 24,
    prefix: "",
    suffix: "/7",
    label: "دعم فني",
    description: "متاح دائماً",
  },
  {
    value: 50,
    prefix: "+",
    suffix: "",
    label: "مدينة",
    description: "نغطيها",
  },
]

function useIntersectionObserver(ref: React.RefObject<HTMLElement>, options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting)
    }, options)

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [ref, options])

  return isIntersecting
}

function AnimatedCounter({ 
  value, 
  prefix = "", 
  suffix = "", 
  duration = 2000 
}: { 
  value: number
  prefix?: string
  suffix?: string
  duration?: number
}) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const isIntersecting = useIntersectionObserver(ref, { threshold: 0.3 })

  useEffect(() => {
    if (isIntersecting && !hasAnimated) {
      setHasAnimated(true)
      let startTime: number
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / duration, 1)
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4)
        setCount(Math.floor(value * easeOutQuart))
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }
  }, [isIntersecting, hasAnimated, value, duration])

  return (
    <div ref={ref} className="font-heading text-4xl font-bold" style={{ color: '#059669' }}>
      {prefix}{count.toLocaleString()}{suffix}
    </div>
  )
}

export function Statistics() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted && theme === 'dark'
  
  return (
    <section 
      id="statistics" 
      className="py-20 sm:py-32 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium mb-6" style={{ backgroundColor: '#059669', color: 'white' }}>
            <span>إحصائيات</span>
          </div>
          <h2 
            className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl transition-colors duration-300 text-foreground"
          >
            أرقام تتحدث عن نفسها
          </h2>
          <p 
            className="mt-6 text-xl leading-8 transition-colors duration-300 text-muted-foreground"
          >
            انضم إلى آلاف التجار الذين يثقون في منصة طيف
          </p>
          </div>

        <div className="mx-auto mt-20 grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, index) => (
            <Card 
              key={index} 
              className="text-center group hover:scale-105 transition-all duration-300 hover:shadow-xl border-0"
              style={{ 
                backgroundColor: mounted ? (isDark ? '#1e293b' : 'white') : 'white',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
              }}
            >
              <CardContent className="p-8">
                <AnimatedCounter 
                  value={stat.value} 
                  prefix={stat.prefix} 
                  suffix={stat.suffix}
                  duration={2000 + (index * 200)} // Staggered animation
                />
                <div 
                  className="mt-4 font-semibold text-lg transition-colors duration-300"
                  style={{ color: mounted ? (isDark ? '#f1f5f9' : '#10182b') : '#10182b' }}
                >
                  {stat.label}
                </div>
                <div 
                  className="mt-2 text-sm transition-colors duration-300"
                  style={{ color: mounted ? (isDark ? '#cbd5e1' : '#64748b') : '#64748b' }}
                >
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}