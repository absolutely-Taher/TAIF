import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Edit, Eye } from "lucide-react"

const products = [
  {
    id: "PRD-001",
    name: "قميص قطني أزرق",
    price: "120 ر.س",
    stock: 15,
    status: "active",
    statusText: "نشط",
    image: "/blue-cotton-shirt.png",
  },
  {
    id: "PRD-002",
    name: "حقيبة جلدية بنية",
    price: "350 ر.س",
    stock: 8,
    status: "active",
    statusText: "نشط",
    image: "/brown-leather-bag.jpg",
  },
  {
    id: "PRD-003",
    name: "ساعة ذكية سوداء",
    price: "890 ر.س",
    stock: 0,
    status: "out_of_stock",
    statusText: "نفد المخزون",
    image: "/black-smart-watch.jpg",
  },
  {
    id: "PRD-004",
    name: "نظارة شمسية",
    price: "180 ر.س",
    stock: 25,
    status: "active",
    statusText: "نشط",
    image: "/stylish-sunglasses.png",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "active":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
    case "out_of_stock":
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
    case "inactive":
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
  }
}

export function ProductsOverview() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-heading">المنتجات</CardTitle>
        <Button variant="outline" size="sm">
          إدارة المنتجات
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {products.map((product) => (
            <div key={product.id} className="flex items-center space-x-4 space-x-reverse p-4 border rounded-lg">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="h-12 w-12 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium truncate">{product.name}</h4>
                  <Badge className={getStatusColor(product.status)}>{product.statusText}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-primary">{product.price}</span>
                  <span className="text-sm text-muted-foreground">المخزون: {product.stock}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse">
                <Button variant="ghost" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
