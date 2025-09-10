import { Button } from "@/components/ui/button"
import { ArrowLeft, Play } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center rounded-full border bg-card px-4 py-2 text-sm font-medium">
            <span className="text-primary">جديد</span>
            <span className="mx-2 text-muted-foreground">•</span>
            <span className="text-muted-foreground">منصة الميرش الأولى في مصر</span>
          </div>

          {/* Heading */}
          <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            <span className="text-primary">أسهل طريقة</span>
            <br />
            لبيع الميرش أونلاين
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            ابدأ بيع الميرش بتاعك دلوقتي من غير ما تشيل هم المخزون أو الطباعة. اختار المنتج، حط التصميم بتاعك، واكسب
            فلوس من كل قطعة تتباع.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="/signup">
                ابدأ البيع دلوقتي
                <ArrowLeft className="mr-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
              <Play className="mr-2 h-4 w-4" />
              شوف إزاي يشتغل
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="text-center">
              <div className="font-heading text-3xl font-bold text-primary">+500</div>
              <div className="text-sm text-muted-foreground">تاجر مصري</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-3xl font-bold text-primary">+25K</div>
              <div className="text-sm text-muted-foreground">منتج متاح</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-3xl font-bold text-primary">+100K جنيه</div>
              <div className="text-sm text-muted-foreground">أرباح شهرية</div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <div className="h-[800px] w-[800px] rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 blur-3xl" />
        </div>
      </div>
    </section>
  )
}
