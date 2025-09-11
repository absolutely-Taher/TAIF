"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogTitle } from "@/components/ui/dialog"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { ArrowLeft, Play, X } from "lucide-react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { useEffect, useState, useRef } from "react"
import { PatternBackground } from "./pattern-background"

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
    <div ref={ref} className="font-heading text-3xl font-bold" style={{ color: '#059669' }}>
      {prefix}{count.toLocaleString()}{suffix}
    </div>
  )
}

export function HeroContent() {
  const { theme } = useTheme()
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  const isDark = mounted && theme === 'dark'
  
  if (!mounted) {
    return (
      <section className="relative py-20 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="animate-pulse">
              <div className="h-16 bg-gray-200 rounded mb-4"></div>
              <div className="h-6 bg-gray-200 rounded mb-8"></div>
              <div className="flex justify-center gap-4 mb-16">
                <div className="h-12 bg-gray-200 rounded w-32"></div>
                <div className="h-12 bg-gray-200 rounded w-32"></div>
              </div>
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                <div className="h-12 bg-gray-200 rounded"></div>
                <div className="h-12 bg-gray-200 rounded"></div>
                <div className="h-12 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }
  
  return (
    <section 
      className="relative py-20 sm:py-32 transition-colors duration-300"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">

          {/* Heading */}
          <h1 
            className="font-heading text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl transition-colors duration-300" 
            style={{ color: mounted ? (isDark ? '#f1f5f9' : '#10182b') : '#10182b' }}
          >
            <span style={{ color: '#059669' }}>أسهل طريقة</span>
            <br />
            لبيع الميرش أونلاين
          </h1>

          {/* Description */}
          <p 
            className="mx-auto mt-6 max-w-2xl text-lg leading-8 transition-colors duration-300" 
            style={{ color: mounted ? (isDark ? '#f1f5f9' : '#10182b') : '#10182b' }}
          >
            ابدأ بيع الميرش بتاعك دلوقتي من غير ما تشيل هم المخزون أو الطباعة. اختار المنتج، حط التصميم بتاعك، واكسب
            فلوس من كل قطعة تتباع.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto" asChild style={{ backgroundColor: '#059669', color: 'white' }}>
              <Link href="/signup">
                ابدأ البيع دلوقتي
                <ArrowLeft className="mr-2 h-4 w-4" />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="w-full sm:w-auto transition-colors duration-300 cursor-pointer" 
              style={{ 
                borderColor: '#059669', 
                color: '#059669',
                backgroundColor: 'transparent'
              }}
              onClick={() => setIsVideoModalOpen(true)}
            >
              <Play className="mr-2 h-4 w-4" />
              شوف إزاي يشتغل
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="text-center">
              <AnimatedCounter 
                value={500} 
                prefix="+" 
                suffix="" 
                duration={2000}
              />
              <div className="text-sm transition-colors duration-300" style={{ color: mounted ? (isDark ? '#f1f5f9' : '#10182b') : '#10182b' }}>تاجر مصري</div>
            </div>
            <div className="text-center">
              <AnimatedCounter 
                value={25000} 
                prefix="+" 
                suffix="" 
                duration={2200}
              />
              <div className="text-sm transition-colors duration-300" style={{ color: mounted ? (isDark ? '#f1f5f9' : '#10182b') : '#10182b' }}>منتج متاح</div>
            </div>
            <div className="text-center">
              <AnimatedCounter 
                value={100000} 
                prefix="+" 
                suffix=" جنيه" 
                duration={2400}
              />
              <div className="text-sm transition-colors duration-300" style={{ color: mounted ? (isDark ? '#f1f5f9' : '#10182b') : '#10182b' }}>أرباح شهرية</div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Tutorial Modal */}
      <Dialog open={isVideoModalOpen} onOpenChange={setIsVideoModalOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <DialogPrimitive.Content
            className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-6xl translate-x-[-50%] translate-y-[-50%] gap-4 border-0 bg-transparent p-8 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg"
          >
            <PatternBackground>
              <DialogTitle className="sr-only">تعلم كيفية استخدام منصة طيف</DialogTitle>
              <div className="relative flex items-center justify-center min-h-[500px] p-8">
                {/* Close Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsVideoModalOpen(false)}
                  className="absolute top-4 right-4 z-50 h-10 w-10 p-0 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-lg"
                >
                  <X className="h-5 w-5" />
                </Button>

                {/* Video Container - Centered */}
                <div className="relative w-full max-w-4xl mx-auto">
                  {/* Video */}
                  <div className="relative w-full h-96 sm:h-[500px] lg:h-[600px] rounded-xl overflow-hidden shadow-2xl">
                    <iframe
                      className="w-full h-full"
                      src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                      title="طيف - إزاي يشتغل"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>

                  {/* Video Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-xl">
                    <h3 className="text-xl font-bold text-white mb-2">
                      تعلم كيفية استخدام منصة طيف
                    </h3>
                    <p className="text-gray-200 text-sm">
                      شاهد هذا الفيديو لتعلم كيفية إنشاء حسابك وبدء بيع الميرش في دقائق معدودة
                    </p>
                  </div>
                </div>
              </div>
            </PatternBackground>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </Dialog>
    </section>
  )
}
