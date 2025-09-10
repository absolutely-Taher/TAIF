"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DataTable } from "@/components/shared/data-table"
import { ProductFormModal } from "@/components/admin/product-form-modal"
import { DesignApprovalCard } from "@/components/admin/design-approval-card"
import { ConfirmationModal } from "@/components/shared/confirmation-modal"
import { useToast } from "@/hooks/use-toast"
import { mockProducts, mockDesigns } from "@/lib/mock-data"
import { Search, Filter, Plus, Edit, Archive, Package, Palette } from "lucide-react"

export default function ProductsPage() {
  const [products, setProducts] = useState(mockProducts)
  const [designs, setDesigns] = useState(mockDesigns)
  const [isProductModalOpen, setIsProductModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<(typeof mockProducts)[0] | null>(null)
  const [confirmModal, setConfirmModal] = useState<{
    open: boolean
    action: "archive" | "approve" | "reject" | null
    itemId: string | null
    itemType: "product" | "design" | null
  }>({ open: false, action: null, itemId: null, itemType: null })
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const { toast } = useToast()

  const handleProductAction = (action: "archive", productId: string) => {
    setConfirmModal({ open: true, action, itemId: productId, itemType: "product" })
  }

  const handleDesignAction = (action: "approve" | "reject", designId: string) => {
    setConfirmModal({ open: true, action, itemId: designId, itemType: "design" })
  }

  const confirmAction = () => {
    if (!confirmModal.action || !confirmModal.itemId || !confirmModal.itemType) return

    if (confirmModal.itemType === "product") {
      // Handle product actions
      const actionLabels = {
        archive: "تم أرشفة المنتج",
      }
      toast({
        title: "تم تنفيذ الإجراء",
        description: actionLabels[confirmModal.action as keyof typeof actionLabels],
      })
    } else if (confirmModal.itemType === "design") {
      // Handle design actions
      const actionMap = {
        approve: "approved" as const,
        reject: "rejected" as const,
      }
      const actionLabels = {
        approve: "تم اعتماد التصميم",
        reject: "تم رفض التصميم",
      }

      setDesigns((prev) =>
        prev.map((design) =>
          design.id === confirmModal.itemId
            ? { ...design, status: actionMap[confirmModal.action as keyof typeof actionMap] }
            : design,
        ),
      )

      toast({
        title: "تم تنفيذ الإجراء",
        description: actionLabels[confirmModal.action as keyof typeof actionLabels],
      })
    }

    setConfirmModal({ open: false, action: null, itemId: null, itemType: null })
  }

  const openProductModal = (product?: (typeof mockProducts)[0]) => {
    setEditingProduct(product || null)
    setIsProductModalOpen(true)
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const pendingDesigns = designs.filter((design) => design.status === "pending")
  const uniqueCategories = Array.from(new Set(products.map((product) => product.category)))

  const productColumns = [
    {
      key: "name",
      header: "اسم المنتج",
      render: (product: (typeof mockProducts)[0]) => (
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
            <Package className="h-6 w-6 text-muted-foreground" />
          </div>
          <div>
            <div className="font-medium">{product.name}</div>
            <div className="text-sm text-muted-foreground">{product.description}</div>
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: "الفئة",
    },
    {
      key: "price",
      header: "السعر",
      render: (product: (typeof mockProducts)[0]) => <div className="font-medium">{product.price} جنيه</div>,
    },
    {
      key: "colors",
      header: "الألوان",
      render: (product: (typeof mockProducts)[0]) => (
        <div className="flex flex-wrap gap-1">
          {product.colors.slice(0, 3).map((color, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {color}
            </Badge>
          ))}
          {product.colors.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{product.colors.length - 3}
            </Badge>
          )}
        </div>
      ),
    },
    {
      key: "sizes",
      header: "المقاسات",
      render: (product: (typeof mockProducts)[0]) => (
        <div className="flex flex-wrap gap-1">
          {product.sizes.map((size, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {size}
            </Badge>
          ))}
        </div>
      ),
    },
    {
      key: "actions",
      header: "الإجراءات",
      render: (product: (typeof mockProducts)[0]) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => openProductModal(product)}>
            <Edit className="h-4 w-4 ml-1" />
            تعديل
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="text-gray-600 border-gray-200 hover:bg-gray-50 bg-transparent"
            onClick={() => handleProductAction("archive", product.id)}
          >
            <Archive className="h-4 w-4 ml-1" />
            أرشفة
          </Button>
        </div>
      ),
    },
  ]

  const getConfirmationContent = () => {
    if (confirmModal.itemType === "product") {
      return {
        title: "أرشفة المنتج",
        description: "هل أنت متأكد من أرشفة هذا المنتج؟ لن يظهر للتجار بعد الآن.",
        confirmText: "أرشفة",
      }
    } else if (confirmModal.itemType === "design") {
      const actionLabels = {
        approve: {
          title: "اعتماد التصميم",
          description: "هل أنت متأكد من اعتماد هذا التصميم؟ سيصبح متاحاً للبيع.",
          confirmText: "اعتماد",
        },
        reject: {
          title: "رفض التصميم",
          description: "هل أنت متأكد من رفض هذا التصميم؟ سيتم إشعار التاجر بالرفض.",
          confirmText: "رفض",
        },
      }
      return confirmModal.action ? actionLabels[confirmModal.action as keyof typeof actionLabels] : null
    }
    return null
  }

  const confirmContent = getConfirmationContent()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">إدارة المنتجات</h1>
        <p className="text-muted-foreground">إدارة المنتجات ومراجعة التصميمات الجديدة</p>
      </div>

      <Tabs defaultValue="products" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="products" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            المنتجات
          </TabsTrigger>
          <TabsTrigger value="designs" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            التصميمات المعلقة
            {pendingDesigns.length > 0 && (
              <Badge variant="outline" className="text-orange-600 border-orange-200 ml-1">
                {pendingDesigns.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>قائمة المنتجات</span>
                <Button onClick={() => openProductModal()}>
                  <Plus className="h-4 w-4 ml-1" />
                  إضافة منتج
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="البحث في المنتجات..."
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
              </div>

              <DataTable data={filteredProducts} columns={productColumns} emptyMessage="لا توجد منتجات" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="designs" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>التصميمات في انتظار الموافقة</span>
                <Badge variant="outline" className="text-orange-600 border-orange-200">
                  {pendingDesigns.length} تصميم
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {pendingDesigns.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Palette className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                  <p>لا توجد تصميمات في انتظار الموافقة</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pendingDesigns.map((design) => (
                    <DesignApprovalCard
                      key={design.id}
                      design={design}
                      onApprove={() => handleDesignAction("approve", design.id)}
                      onReject={() => handleDesignAction("reject", design.id)}
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <ProductFormModal
        product={editingProduct}
        open={isProductModalOpen}
        onOpenChange={setIsProductModalOpen}
        onSave={(product) => {
          if (editingProduct) {
            setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)))
            toast({ title: "تم تحديث المنتج", description: "تم حفظ التغييرات بنجاح" })
          } else {
            setProducts((prev) => [...prev, { ...product, id: String(prev.length + 1) }])
            toast({ title: "تم إضافة المنتج", description: "تم إضافة المنتج الجديد بنجاح" })
          }
          setIsProductModalOpen(false)
          setEditingProduct(null)
        }}
      />

      <ConfirmationModal
        open={confirmModal.open}
        onOpenChange={(open) => setConfirmModal((prev) => ({ ...prev, open }))}
        title={confirmContent?.title || ""}
        description={confirmContent?.description || ""}
        confirmText={confirmContent?.confirmText || "تأكيد"}
        onConfirm={confirmAction}
        variant={confirmModal.action === "reject" || confirmModal.action === "archive" ? "destructive" : "default"}
      />
    </div>
  )
}
