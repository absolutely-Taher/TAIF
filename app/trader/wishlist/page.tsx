"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Heart, Trash2, Users } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const wishlistProducts = [
  {
    id: 1,
    name: "هودي قطني كلاسيك",
    image: "/cozy-hoodie.png",
    price: 180,
    profit: 45,
    category: "هوديز",
    colors: ["أسود", "أبيض", "رمادي"],
    otherSellers: 12,
  },
  {
    id: 2,
    name: "تيشيرت قطن 100%",
    image: "/plain-white-tshirt.png",
    price: 120,
    profit: 30,
    category: "تيشيرتات",
    colors: ["أسود", "أبيض", "أزرق"],
    otherSellers: 8,
  },
  {
    id: 3,
    name: "شنطة قماش عملية",
    image: "/simple-canvas-tote.png",
    price: 85,
    profit: 25,
    category: "شنط",
    colors: ["بيج", "أسود"],
    otherSellers: 5,
  },
]

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(wishlistProducts)
  const [isPending] = useState(false) // This would come from user context

  const removeFromWishlist = (productId: number) => {
    setWishlist((prev) => prev.filter((product) => product.id !== productId))
  }

  return (
    <div className="space-y-6" dir="auto">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">المفضلة</h1>
        <p className="text-muted-foreground">المنتجات اللي حفظتها عشان تضيفها لاحقاً</p>
      </div>

      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="aspect-square relative mb-4 overflow-hidden rounded-lg bg-muted">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <Badge className="absolute top-2 right-2 bg-primary/90">{product.category}</Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 left-2 h-8 w-8 p-0 bg-white/80 hover:bg-white"
                    onClick={() => removeFromWishlist(product.id)}
                  >
                    <Trash2 className="h-3 w-3 text-red-600" />
                  </Button>
                </div>

                <div className="space-y-2">
                  <h3 className="font-heading font-semibold text-foreground">{product.name}</h3>

                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">السعر:</span>
                    <span className="font-medium">{product.price} جنيه</span>
                  </div>

                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">الربح:</span>
                    <span className="font-medium text-green-600">{product.profit} جنيه</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-3 w-3" />
                    <span>{product.otherSellers} بائع آخر يبيع هذا المنتج</span>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex-1">
                            <Button size="sm" className="w-full" disabled={isPending}>
                              <Plus className="ml-1 h-3 w-3" />
                              أضف للمتجر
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
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-heading text-lg font-semibold mb-2">مافيش منتجات في المفضلة</h3>
            <p className="text-muted-foreground mb-4">ابدأ بإضافة منتجات للمفضلة عشان تلاقيها هنا</p>
            <Button asChild>
              <a href="/trader/products">تصفح المنتجات</a>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
