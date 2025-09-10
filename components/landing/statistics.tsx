import { Card, CardContent } from "@/components/ui/card"

const stats = [
  {
    value: "+1,200",
    label: "تاجر نشط",
    description: "ينمو يومياً",
  },
  {
    value: "+75,000",
    label: "منتج متاح",
    description: "في جميع الفئات",
  },
  {
    value: "+150,000",
    label: "طلب مكتمل",
    description: "بنجاح",
  },
  {
    value: "98%",
    label: "رضا العملاء",
    description: "تقييم ممتاز",
  },
  {
    value: "24/7",
    label: "دعم فني",
    description: "متاح دائماً",
  },
  {
    value: "+50",
    label: "مدينة",
    description: "نغطيها",
  },
]

export function Statistics() {
  return (
    <section id="statistics" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            أرقام تتحدث عن نفسها
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">انضم إلى آلاف التجار الذين يثقون في منصة طائف</p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-6">
                <div className="font-heading text-4xl font-bold text-primary">{stat.value}</div>
                <div className="mt-2 font-semibold text-foreground">{stat.label}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
