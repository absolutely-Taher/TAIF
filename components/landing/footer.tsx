import Link from "next/link"
import { SITE_CONFIG } from "@/lib/constants"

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
      { name: "واتساب الدعم", href: "https://wa.me/201234567890" },
      { name: "مركز المساعدة", href: "/help" },
      { name: "اتصل بنا", href: "/contact" },
    ],
  },
  legal: {
    title: "قانوني",
    links: [
      { name: "شروط الاستخدام", href: "/terms" },
      { name: "سياسة الخصوصية", href: "/privacy" },
    ],
  },
}

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 space-x-reverse">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-heading font-bold">
                ط
              </div>
              <span className="font-heading text-xl font-bold text-foreground">{SITE_CONFIG.nameAr}</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              أسهل طريقة لبيع الميرش أونلاين في مصر. ابدأ دلوقتي واكسب فلوس من تصميماتك.
            </p>
            <div className="mt-4">
              <Link
                href="https://wa.me/201234567890"
                className="inline-flex items-center text-sm text-primary hover:text-primary/80 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                واتساب الدعم: 01234567890
              </Link>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h3 className="font-semibold text-foreground">{section.title}</h3>
              <ul className="mt-4 space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <p className="text-sm text-muted-foreground">© 2024 {SITE_CONFIG.nameAr}. جميع الحقوق محفوظة.</p>
            <div className="mt-4 sm:mt-0 flex items-center space-x-4 space-x-reverse">
              <span className="text-sm text-muted-foreground">صنع بـ ❤️ في مصر</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
