import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export function CallToAction() {
  return (
    <section className="py-20 sm:py-32 bg-primary relative">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            جاهز تبدأ تكسب من الميرش؟
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            سجل دلوقتي في طيف وابدأ بيع تصميماتك واكسب فلوس من كل قطعة
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto" asChild>
              <Link href="/signup">
                ابدأ البيع دلوقتي
                <ArrowLeft className="mr-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <Link href="https://wa.me/201234567890" target="_blank" rel="noopener noreferrer">
                كلمنا على واتساب
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
