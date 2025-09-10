import { Card, CardContent } from "@/components/ui/card"
import { Store, Package, CreditCard, BarChart3, Shield, Headphones, Smartphone, Globe } from "lucide-react"

const features = [
  {
    icon: Package,
    title: "بدون حد أدنى",
    description: "ابدأ بيع الميرش من غير ما تشيل هم المخزون أو الحد الأدنى للطلبات",
  },
  {
    icon: CreditCard,
    title: "أرباح لحظية",
    description: "اكسب فلوس من كل قطعة تتباع واستلم أرباحك في محفظتك فوراً",
  },
  {
    icon: Shield,
    title: "خامات عالية الجودة",
    description: "كل المنتجات مطبوعة على خامات ممتازة تضمن رضا العملاء",
  },
  {
    icon: Smartphone,
    title: "سهل الاستخدام",
    description: "واجهة بسيطة وسهلة تخليك تدير شغلك من الموبايل أو الكمبيوتر",
  },
  {
    icon: BarChart3,
    title: "تقارير مفصلة",
    description: "تابع مبيعاتك وأرباحك بتقارير واضحة ومفهومة",
  },
  {
    icon: Headphones,
    title: "دعم فني مصري",
    description: "فريق دعم مصري متاح على واتساب لمساعدتك في أي وقت",
  },
  {
    icon: Store,
    title: "تصميمات جاهزة",
    description: "مكتبة ضخمة من التصميمات الجاهزة أو ارفع تصميمك الخاص",
  },
  {
    icon: Globe,
    title: "توصيل لكل مصر",
    description: "نوصل منتجاتك لعملائك في كل محافظات مصر",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            ليه تختار طائف؟
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">كل اللي محتاجه عشان تبدأ بيع الميرش وتكسب فلوس</p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
