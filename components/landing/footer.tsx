"use client"

import Link from "next/link"
import { SITE_CONFIG } from "@/lib/constants"
import { useTheme } from "next-themes"
import { MessageCircle, HelpCircle, Phone, Mail, MapPin, Heart } from "lucide-react"
import { useEffect, useState } from "react"

const footerLinks = {
  platform: {
    title: "المنصة",
    links: [
      { name: "المنتجات", href: "#products" },
      { name: "إزاي يشتغل", href: "#how-it-works" },
      { name: "الأسئلة الشائعة", href: "#faq" },
    ],
  },
  support: {
    title: "الدعم",
    links: [
      { name: "واتساب الدعم", href: "https://wa.me/201234567890", icon: MessageCircle },
      { name: "مركز المساعدة", href: "/help", icon: HelpCircle },
      { name: "اتصل بنا", href: "/contact", icon: Phone },
    ],
  },
  legal: {
    title: "قانوني",
    links: [
      { name: "شروط الاستخدام", href: "/terms" },
      { name: "سياسة الخصوصية", href: "/privacy" },
    ],
  },
} as const

const contactInfo = [
  { icon: MessageCircle, text: "واتساب: 01234567890", href: "https://wa.me/201234567890" },
  { icon: Mail, text: "البريد الإلكتروني: info@taif.com", href: "mailto:info@taif.com" },
  { icon: MapPin, text: "القاهرة، مصر", href: "#" },
]

export function Footer() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted && theme === 'dark'

  return (
    <footer 
      className="relative overflow-hidden"
      style={{ 
        borderTop: `1px solid ${mounted ? (isDark ? '#1e293b' : '#e2e8f0') : '#e2e8f0'}`
      }}
    >

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 space-x-reverse group">
              <div 
                className="flex h-12 w-12 items-center justify-center rounded-xl font-heading font-bold text-white shadow-lg group-hover:scale-105 transition-transform duration-300"
                style={{ backgroundColor: '#059669' }}
              >
                ط
              </div>
              <span 
                className="font-heading text-2xl font-bold transition-colors duration-300"
                style={{ color: mounted ? (isDark ? '#f1f5f9' : '#10182b') : '#10182b' }}
              >
                {SITE_CONFIG.nameAr}
              </span>
            </Link>
            <p 
              className="mt-6 text-base leading-relaxed transition-colors duration-300"
              style={{ color: mounted ? (isDark ? '#cbd5e1' : '#64748b') : '#64748b' }}
            >
              أسهل طريقة لبيع الميرش أونلاين في مصر. ابدأ دلوقتي واكسب فلوس من تصميماتك.
            </p>
            
            {/* Contact Info */}
            <div className="mt-8 space-y-3">
              {contactInfo.map((contact, index) => (
                <Link
                  key={index}
                  href={contact.href}
                  className="flex items-center gap-3 text-sm transition-colors duration-300 hover:opacity-80"
                  style={{ color: mounted ? (isDark ? '#cbd5e1' : '#64748b') : '#64748b' }}
                  target={contact.href.startsWith("http") ? "_blank" : undefined}
                  rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <contact.icon className="h-4 w-4" style={{ color: '#059669' }} />
                  <span>{contact.text}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h3 
                className="font-bold text-lg mb-6 transition-colors duration-300"
                style={{ color: mounted ? (isDark ? '#f1f5f9' : '#10182b') : '#10182b' }}
              >
                {section.title}
              </h3>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="flex items-center gap-2 text-sm transition-all duration-300 hover:translate-x-1 group"
                      style={{ color: mounted ? (isDark ? '#cbd5e1' : '#64748b') : '#64748b' }}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {'icon' in link && link.icon && <link.icon className="h-4 w-4" style={{ color: '#059669' }} />}
                      <span className="group-hover:opacity-80">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div 
          className="mt-16 p-8 rounded-2xl border-2 border-dashed transition-colors duration-300"
          style={{ 
            backgroundColor: mounted ? (isDark ? '#1e293b' : 'white') : 'white',
            borderColor: '#059669'
          }}
        >
          <div className="text-center max-w-2xl mx-auto">
            <h3 
              className="font-heading text-2xl font-bold mb-4 transition-colors duration-300"
              style={{ color: mounted ? (isDark ? '#f1f5f9' : '#10182b') : '#10182b' }}
            >
              ابقى على اطلاع
            </h3>
            <p 
              className="text-base mb-6 transition-colors duration-300"
              style={{ color: mounted ? (isDark ? '#cbd5e1' : '#64748b') : '#64748b' }}
            >
              اشترك في نشرتنا الإخبارية عشان تبقى أول واحد يعرف عن العروض الجديدة والمميزات
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="البريد الإلكتروني"
                className="flex-1 px-4 py-3 rounded-lg border-2 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-opacity-50 focus:ring-[#059669]"
                style={{ 
                  backgroundColor: mounted ? (isDark ? '#10182b' : '#f8fafc') : '#f8fafc',
                  borderColor: mounted ? (isDark ? '#374151' : '#e2e8f0') : '#e2e8f0',
                  color: mounted ? (isDark ? '#f1f5f9' : '#10182b') : '#10182b'
                }}
              />
              <button
                className="px-6 py-3 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{ 
                  backgroundColor: '#059669',
                  boxShadow: '0 4px 14px 0 rgba(5, 150, 105, 0.3)'
                }}
              >
                اشترك
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div 
          className="mt-12 pt-8 transition-colors duration-300"
          style={{ borderTop: `1px solid ${mounted ? (isDark ? '#374151' : '#e2e8f0') : '#e2e8f0'}` }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p 
              className="text-sm transition-colors duration-300"
              style={{ color: mounted ? (isDark ? '#9ca3af' : '#6b7280') : '#6b7280' }}
            >
              © 2024 {SITE_CONFIG.nameAr}. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-2 text-sm transition-colors duration-300" style={{ color: mounted ? (isDark ? '#9ca3af' : '#6b7280') : '#6b7280' }}>
              <span>صنع بـ</span>
              <Heart className="h-4 w-4 text-red-500" />
              <span>في مصر</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
