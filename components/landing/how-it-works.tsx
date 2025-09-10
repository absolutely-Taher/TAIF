import { Card, CardContent } from "@/components/ui/card"
import { UserPlus, Palette, Package, TrendingUp } from "lucide-react"

const steps = [
  {
    icon: UserPlus,
    step: "1",
    title: "سجل حسابك",
    description: "سجل كتاجر جديد وانتظر موافقة الإدارة عشان تبدأ البيع",
  },
  {
    icon: Palette,
    step: "2",
    title: "اختار المنتج",
    description: "تصفح مكتبة المنتجات واختار اللي عايز تبيعه من هوديز وتيشيرتات",
  },
  {
    icon: Package,
    step: "3",
    title: "حط تصميمك",
    description: "ارفع تصميمك أو اختار من التصميمات الجاهزة وحدد السعر",
  },
  {
    icon: TrendingUp,
    step: "4",
    title: "ابدأ الكسب",
    description: "اعمل طلبات لعملائك واكسب ربحك من كل قطعة تتباع",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">إزاي يشتغل؟</h2>
          <p className="mt-4 text-lg text-muted-foreground">أربع خطوات بسيطة عشان تبدأ تكسب فلوس من الميرش</p>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="h-full">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <step.icon className="h-8 w-8" />
                  </div>
                  <div className="mt-4 flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-sm font-bold mx-auto">
                    {step.step}
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-border z-10 transform translate-x-4" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
