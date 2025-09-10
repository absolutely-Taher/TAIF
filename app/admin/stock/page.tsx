"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StockEditModal } from "@/components/admin/stock-edit-modal"
import { useToast } from "@/hooks/use-toast"
import { Search, Filter, AlertTriangle, Package, Edit, TrendingDown } from "lucide-react"

// Extended stock data with quantities and alerts
const extendedMockStock = [
  {
    category: "تيشيرتات",
    items: [
      {
        color: "أبيض",
        sizes: { S: 50, M: 30, L: 20, XL: 10 },
        lowStock: ["XL"],
      },
      {
        color: "أسود",
        sizes: { S: 45, M: 25, L: 15, XL: 5 },
        lowStock: ["XL"],
      },
      {
        color: "أزرق",
        sizes: { S: 35, M: 20, L: 8, XL: 3 },
        lowStock: ["L", "XL"],
      },
    ],
  },
  {
    category: "هوديز",
    items: [
      {
        color: "رمادي",
        sizes: { M: 40, L: 30, XL: 20, XXL: 10 },
        lowStock: [],
      },
      {
        color: "أسود",
        sizes: { M: 35, L: 25, XL: 15, XXL: 8 },
        lowStock: ["XXL"],
      },
      {
        color: "كحلي",
        sizes: { M: 25, L: 12, XL: 6, XXL: 2 },
        lowStock: ["L", "XL", "XXL"],
      },
    ],
  },
  {
    category: "حقائب",
    items: [
      {
        color: "أسود",
        sizes: { "مقاس واحد": 45 },
        lowStock: [],
      },
      {
        color: "بني",
        sizes: { "مقاس واحد": 8 },
        lowStock: ["مقاس واحد"],
      },
      {
        color: "أزرق",
        sizes: { "مقاس واحد": 15 },
        lowStock: [],
      },
    ],
  },
]

export default function StockPage() {
  const [stock, setStock] = useState(extendedMockStock)
  const [selectedItem, setSelectedItem] = useState<{
    category: string
    color: string
    sizes: Record<string, number>
  } | null>(null)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [alertFilter, setAlertFilter] = useState<string>("all")
  const { toast } = useToast()

  const openEditModal = (category: string, item: any) => {
    setSelectedItem({
      category,
      color: item.color,
      sizes: item.sizes,
    })
    setIsEditModalOpen(true)
  }

  const handleStockUpdate = (updatedSizes: Record<string, number>) => {
    if (!selectedItem) return

    setStock((prev) =>
      prev.map((categoryData) =>
        categoryData.category === selectedItem.category
          ? {
              ...categoryData,
              items: categoryData.items.map((item) =>
                item.color === selectedItem.color
                  ? {
                      ...item,
                      sizes: updatedSizes,
                      lowStock: Object.entries(updatedSizes)
                        .filter(([_, quantity]) => quantity <= 10)
                        .map(([size]) => size),
                    }
                  : item,
              ),
            }
          : categoryData,
      ),
    )

    toast({
      title: "تم تحديث المخزون",
      description: `تم تحديث مخزون ${selectedItem.color} - ${selectedItem.category}`,
    })

    setIsEditModalOpen(false)
    setSelectedItem(null)
  }

  const filteredStock = stock.filter((categoryData) => {
    const matchesCategory = categoryFilter === "all" || categoryData.category === categoryFilter
    const matchesSearch = categoryData.category.toLowerCase().includes(searchTerm.toLowerCase())
    const hasLowStock = categoryData.items.some((item) => item.lowStock.length > 0)
    const matchesAlert = alertFilter === "all" || (alertFilter === "low" && hasLowStock)

    return matchesCategory && matchesSearch && matchesAlert
  })

  const getTotalLowStockItems = () => {
    return stock.reduce((total, categoryData) => {
      return (
        total +
        categoryData.items.reduce((categoryTotal, item) => {
          return categoryTotal + item.lowStock.length
        }, 0)
      )
    }, 0)
  }

  const getTotalItems = () => {
    return stock.reduce((total, categoryData) => {
      return (
        total +
        categoryData.items.reduce((categoryTotal, item) => {
          return categoryTotal + Object.values(item.sizes).reduce((sum, qty) => sum + qty, 0)
        }, 0)
      )
    }, 0)
  }

  const getStockStatusBadge = (quantity: number) => {
    if (quantity <= 5) {
      return <Badge className="bg-red-100 text-red-800 border-red-200">نفد</Badge>
    } else if (quantity <= 10) {
      return <Badge className="bg-orange-100 text-orange-800 border-orange-200">قليل</Badge>
    } else if (quantity <= 20) {
      return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">متوسط</Badge>
    } else {
      return <Badge className="bg-green-100 text-green-800 border-green-200">متوفر</Badge>
    }
  }

  const uniqueCategories = Array.from(new Set(stock.map((item) => item.category)))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">إدارة المخزون</h1>
        <p className="text-muted-foreground">مراقبة وإدارة مخزون جميع المنتجات</p>
      </div>

      {/* Stock Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">إجمالي المخزون</CardTitle>
            <Package className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading">{getTotalItems()}</div>
            <p className="text-xs text-muted-foreground mt-1">قطعة في المخزون</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">تنبيهات المخزون</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading text-orange-600">{getTotalLowStockItems()}</div>
            <p className="text-xs text-muted-foreground mt-1">منتج يحتاج تجديد</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">الفئات</CardTitle>
            <TrendingDown className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading">{uniqueCategories.length}</div>
            <p className="text-xs text-muted-foreground mt-1">فئة منتج</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>تفاصيل المخزون</span>
            <Badge variant="outline" className="text-orange-600 border-orange-200">
              {getTotalLowStockItems()} تنبيه
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="البحث في الفئات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-48">
                <Filter className="h-4 w-4 ml-2" />
                <SelectValue placeholder="فلترة حسب الفئة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الفئات</SelectItem>
                {uniqueCategories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={alertFilter} onValueChange={setAlertFilter}>
              <SelectTrigger className="w-48">
                <AlertTriangle className="h-4 w-4 ml-2" />
                <SelectValue placeholder="فلترة حسب التنبيهات" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع المنتجات</SelectItem>
                <SelectItem value="low">مخزون قليل فقط</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-6">
            {filteredStock.map((categoryData) => (
              <div key={categoryData.category} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-heading font-semibold">{categoryData.category}</h3>
                  <Badge variant="outline">{categoryData.items.length} لون</Badge>
                </div>

                <div className="space-y-4">
                  {categoryData.items.map((item, index) => (
                    <div key={index} className="border rounded-lg p-4 bg-muted/20">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full border-2 border-gray-300 bg-gradient-to-br from-gray-100 to-gray-200"></div>
                          <span className="font-medium">{item.color}</span>
                          {item.lowStock.length > 0 && (
                            <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                              <AlertTriangle className="h-3 w-3 ml-1" />
                              {item.lowStock.length} تنبيه
                            </Badge>
                          )}
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => openEditModal(categoryData.category, item)}>
                          <Edit className="h-4 w-4 ml-1" />
                          تعديل
                        </Button>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                        {Object.entries(item.sizes).map(([size, quantity]) => (
                          <div key={size} className="text-center p-3 border rounded-lg bg-background">
                            <div className="text-sm font-medium mb-1">{size}</div>
                            <div className="text-lg font-bold mb-2">{quantity}</div>
                            {getStockStatusBadge(quantity)}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {filteredStock.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
              <p>لا توجد منتجات تطابق المعايير المحددة</p>
            </div>
          )}
        </CardContent>
      </Card>

      <StockEditModal
        item={selectedItem}
        open={isEditModalOpen}
        onOpenChange={setIsEditModalOpen}
        onSave={handleStockUpdate}
      />
    </div>
  )
}
