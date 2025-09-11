"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const categories = ["هوديز", "تيشيرتات", "شنط", "اكسسوارات"]

const stockData = {
  هوديز: {
    colors: [
      {
        name: "أسود",
        image: "/hoodie-front.jpg",
        sizes: {
          S: "متاح",
          M: "متاح",
          L: "قليل",
          XL: "متاح",
          XXL: "غير متاح",
        },
      },
      {
        name: "أبيض",
        image: "/hoodie-side.jpg",
        sizes: {
          S: "متاح",
          M: "متاح",
          L: "متاح",
          XL: "قليل",
          XXL: "متاح",
        },
      },
    ],
  },
  تيشيرتات: {
    colors: [
      {
        name: "أسود",
        image: "/blue-cotton-shirt.png",
        sizes: {
          S: "متاح",
          M: "متاح",
          L: "متاح",
          XL: "متاح",
          XXL: "قليل",
        },
      },
    ],
  },
  شنط: {
    colors: [
      {
        name: "بني",
        image: "/brown-leather-bag.jpg",
        sizes: {
          "مقاس واحد": "قليل",
        },
      },
      {
        name: "قماش",
        image: "/simple-canvas-tote.png",
        sizes: {
          "مقاس واحد": "متاح",
        },
      },
    ],
  },
  اكسسوارات: {
    colors: [
      {
        name: "نظارة شمس",
        image: "/stylish-sunglasses.png",
        sizes: {
          "مقاس واحد": "متاح",
        },
      },
      {
        name: "حقيبة صغيرة",
        image: "/placeholder.jpg",
        sizes: {
          "مقاس واحد": "غير متاح",
        },
      },
    ],
  },
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "متاح":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
    case "قليل":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
    case "غير متاح":
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
  }
}

export default function StockPage() {
  const [selectedCategory, setSelectedCategory] = useState("هوديز")

  return (
    <div className="space-y-6" dir="auto">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">المخزون</h1>
        <p className="text-muted-foreground">تابع حالة المخزون للمنتجات المختلفة</p>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            onClick={() => setSelectedCategory(category)}
            className="whitespace-nowrap"
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Stock Tables */}
      {stockData[selectedCategory as keyof typeof stockData] ? (
        <div className="space-y-6">
          {stockData[selectedCategory as keyof typeof stockData].colors.map((colorData, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="text-base font-semibold">{colorData.name}</span>
                  <div className="ml-auto w-20 h-20 rounded-md overflow-hidden border bg-muted">
                    {"image" in colorData && colorData.image ? (
                      <img src={colorData.image as string} alt={colorData.name} className="w-full h-full object-cover" />
                    ) : (
                      <div
                        className="w-full h-full"
                        style={{
                          backgroundColor:
                            colorData.name === "أسود" ? "#000" : colorData.name === "أبيض" ? "#fff" : "#6B7280",
                        }}
                      />
                    )}
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-right py-2 font-semibold">المقاس</th>
                        <th className="text-right py-2 font-semibold">الحالة</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(colorData.sizes).map(([size, status]) => (
                        <tr key={size} className="border-b">
                          <td className="py-3 font-medium">{size}</td>
                          <td className="py-3">
                            <Badge className={getStatusColor(status)}>{status}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-muted-foreground">مافيش بيانات مخزون متاحة لهذا التصنيف</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
