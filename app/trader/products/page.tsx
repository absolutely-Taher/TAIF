"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Heart } from "lucide-react"
import Link from "next/link"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useToast } from "@/hooks/use-toast"

const products = [
  {
    id: 1,
    name: "هودي قطني كلاسيك",
    image: "/cozy-hoodie.png",
    price: 180,
    profit: 45,
    sales: 23,
    category: "هوديز",
    colors: ["أسود", "أبيض", "رمادي"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 2,
    name: "تيشيرت قطن 100%",
    image: "/plain-white-tshirt.png",
    price: 120,
    profit: 30,
    sales: 45,
    category: "تيشيرتات",
    colors: ["أسود", "أبيض", "أزرق"],
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: 3,
    name: "شنطة قماش عملية",
    image: "/simple-canvas-tote.png",
    price: 85,
    profit: 25,
    sales: 12,
    category: "شنط",
    colors: ["بيج", "أسود"],
    sizes: ["واحد"],
  },
]

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("الكل")
  const [isPending, setIsPending] = useState(false)
  const [favourites, setFavourites] = useState<number[]>([])
  const { toast } = useToast()

  // Load session and persisted favourites on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const raw = localStorage.getItem("taif_session")
      if (raw) {
        try {
          const s = JSON.parse(raw)
          setIsPending(s?.role === "trader" && s?.status === "pending")
        } catch {}
      }
      const favRaw = localStorage.getItem("taif_trader_favs")
      if (favRaw) {
        try {
          const arr = JSON.parse(favRaw)
          if (Array.isArray(arr)) setFavourites(arr)
        } catch {}
      }
    }
  }, [])

  const persistFavourites = (next: number[]) => {
    setFavourites(next)
    if (typeof window !== "undefined") {
      localStorage.setItem("taif_trader_favs", JSON.stringify(next))
    }
  }

  const toggleFavourite = (productId: number) => {
    if (isPending) return
    const next = favourites.includes(productId)
      ? favourites.filter((id) => id !== productId)
      : [...favourites, productId]
    persistFavourites(next)
    toast({
      title: favourites.includes(productId) ? "تم الإزالة من المفضلة" : "تمت الإضافة للمفضلة",
    })
  }

  const addToCart = (productId: number) => {
    if (isPending) return
    if (typeof window === "undefined") return
    const raw = localStorage.getItem("taif_trader_cart")
    let cart: Array<{ id: number; qty: number }> = []
    try {
      cart = raw ? JSON.parse(raw) : []
    } catch {
      cart = []
    }
    const exists = cart.find((c) => c.id === productId)
    if (exists) {
      exists.qty += 1
    } else {
      cart.push({ id: productId, qty: 1 })
    }
    localStorage.setItem("taif_trader_cart", JSON.stringify(cart))
    toast({ title: "تمت الإضافة", description: "تم إضافة المنتج إلى السلة" })
  }

  const categories = ["الكل", "هوديز", "تيشيرتات", "شنط", "اكسسوارات"]

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "الكل" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-6" dir="auto">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">المنتجات</h1>
        <p className="text-muted-foreground">تصفح واختار المنتجات اللي عايز تبيعها</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="دور على منتج..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="whitespace-nowrap"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="group hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <Link href={`/trader/products/${product.id}`}>
                <div className="aspect-square relative mb-4 overflow-hidden rounded-lg bg-muted">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <Badge className="absolute top-2 right-2 bg-primary/90">{product.category}</Badge>
                </div>
              </Link>

              <div className="space-y-2">
                <Link href={`/trader/products/${product.id}`} className="block">
                  <h3 className="font-heading font-semibold text-foreground hover:underline">{product.name}</h3>
                </Link>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">السعر:</span>
                  <span className="font-medium">{product.price} جنيه</span>
                </div>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">الربح:</span>
                  <span className="font-medium text-green-600">{product.profit} جنيه</span>
                </div>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">المبيعات:</span>
                  <span className="font-medium">{product.sales} قطعة</span>
                </div>

                <div className="flex gap-2 pt-2">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="flex-1">
                          <Button size="sm" className="w-full" disabled={isPending} onClick={() => addToCart(product.id)}>
                            <Plus className="ml-1 h-3 w-3" />
                            أضف للسلة
                          </Button>
                        </div>
                      </TooltipTrigger>
                      {isPending && (
                        <TooltipContent>
                          <p>غير متاح لحين موافقة الإدارة</p>
                        </TooltipContent>
                      )}
                    </Tooltip>
                  </TooltipProvider>

                  <Button
                    variant={favourites.includes(product.id) ? "default" : "outline"}
                    size="sm"
                    className="px-3 bg-transparent"
                    disabled={isPending}
                    onClick={() => toggleFavourite(product.id)}
                    aria-pressed={favourites.includes(product.id)}
                    aria-label={favourites.includes(product.id) ? "إزالة من المفضلة" : "إضافة للمفضلة"}
                  >
                    <Heart className={`h-3 w-3 ${favourites.includes(product.id) ? "fill-current" : ""}`} />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">مافيش منتجات تطابق البحث</p>
        </div>
      )}
    </div>
  )
}
