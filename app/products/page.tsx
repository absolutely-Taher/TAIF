"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { SITE_CONFIG } from "@/lib/constants"
import { extendedProducts } from "@/lib/extended-products"
import { useTheme } from "next-themes"
import Image from "next/image"
import Link from "next/link"
import { PatternBackground } from "@/components/landing/pattern-background"
import { Moon, Sun, Search, Filter, Heart, ShoppingCart, Star } from "lucide-react"

const products = extendedProducts

const categories = ["الكل", "تيشيرتات", "هوديز", "حقائب", "إكسسوارات"]
const colors = ["الكل", "أبيض", "أسود", "أزرق", "أحمر", "أخضر", "رمادي", "كحلي", "بني", "فضي", "ذهبي"]
const sizes = ["الكل", "XS", "S", "M", "L", "XL", "XXL", "واحد"]

export default function ProductsPage() {
  const { theme, setTheme } = useTheme()
  const isDark = theme === 'dark'
  
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("الكل")
  const [selectedColors, setSelectedColors] = useState<string[]>(["الكل"])
  const [selectedSizes, setSelectedSizes] = useState<string[]>(["الكل"])
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [sortBy, setSortBy] = useState("الأحدث")
  const [visibleProducts, setVisibleProducts] = useState(12)
  const [favorites, setFavorites] = useState<string[]>([])

  const sortOptions = ["الأحدث", "الأقدم", "الأرخص", "الأغلى", "الأعلى تقييماً"]

  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesCategory = selectedCategory === "الكل" || product.category === selectedCategory
      
      const matchesColors = selectedColors.includes("الكل") || 
                           selectedColors.some(color => product.colors?.includes(color))
      
      const matchesSizes = selectedSizes.includes("الكل") || 
                          selectedSizes.some(size => product.sizes?.includes(size))
      
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
      
      return matchesSearch && matchesCategory && matchesColors && matchesSizes && matchesPrice
    })

    // Sort products
    switch (sortBy) {
      case "الأرخص":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "الأغلى":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "الأعلى تقييماً":
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break
      case "الأقدم":
        filtered.sort((a, b) => a.id.localeCompare(b.id))
        break
      default: // الأحدث
        filtered.sort((a, b) => b.id.localeCompare(a.id))
    }

    return filtered
  }, [searchQuery, selectedCategory, selectedColors, selectedSizes, priceRange, sortBy])

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const handleColorChange = (color: string) => {
    if (color === "الكل") {
      setSelectedColors(["الكل"])
    } else {
      setSelectedColors(prev => {
        const newColors = prev.filter(c => c !== "الكل")
        return newColors.includes(color) 
          ? newColors.filter(c => c !== color)
          : [...newColors, color]
      })
    }
  }

  const handleSizeChange = (size: string) => {
    if (size === "الكل") {
      setSelectedSizes(["الكل"])
    } else {
      setSelectedSizes(prev => {
        const newSizes = prev.filter(s => s !== "الكل")
        return newSizes.includes(size) 
          ? newSizes.filter(s => s !== size)
          : [...newSizes, size]
      })
    }
  }

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header 
        className="sticky top-0 z-50 w-full backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b shadow-sm"
        style={{ 
          backgroundColor: isDark ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.8)',
          borderBottomColor: isDark ? '#1e293b' : '#e2e8f0'
        }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2 space-x-reverse">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#059669' }}
              >
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span 
                className="font-heading text-xl font-bold"
                style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
              >
                {SITE_CONFIG.nameAr}
              </span>
            </Link>
            
            <div className="flex items-center space-x-4 space-x-reverse">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                className="p-2"
              >
                {isDark ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/auth/login">تسجيل الدخول</Link>
              </Button>
              <Button size="sm" style={{ backgroundColor: '#059669', color: 'white' }} asChild>
                <Link href="/auth/register">إنشاء حساب</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <PatternBackground>
        <main className="relative z-10">
          <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
              <h1 
                className="text-3xl font-bold mb-2"
                style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
              >
                جميع المنتجات
              </h1>
              <p 
                className="text-muted-foreground"
                style={{ color: isDark ? '#cbd5e1' : '#64748b' }}
              >
                اكتشف مجموعة واسعة من المنتجات عالية الجودة
              </p>
            </div>

            {/* Search and Filter Bar */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4 z-10" />
                <Input
                  placeholder="البحث في المنتجات..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10 h-12"
                  style={{ 
                    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.8)',
                    borderColor: isDark ? '#374151' : '#d1d5db',
                    backdropFilter: 'blur(10px)'
                  }}
                />
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant={selectedCategory !== "الكل" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory("الكل")}
                  className="h-12"
                  style={{ 
                    backgroundColor: selectedCategory !== "الكل" ? '#059669' : isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.8)',
                    borderColor: isDark ? '#374151' : '#d1d5db',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  الكل
                </Button>
                {categories.slice(1).map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="h-12"
                    style={{ 
                      backgroundColor: selectedCategory === category ? '#059669' : isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.8)',
                      borderColor: isDark ? '#374151' : '#d1d5db',
                      backdropFilter: 'blur(10px)'
                    }}
                  >
                    {category}
                  </Button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-12 px-3 rounded-md border bg-transparent"
                  style={{ 
                    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.8)',
                    borderColor: isDark ? '#374151' : '#d1d5db',
                    backdropFilter: 'blur(10px)',
                    color: isDark ? '#f1f5f9' : '#10182b'
                  }}
                >
                  {sortOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Mobile Filter Button */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="md:hidden h-12">
                    <Filter className="h-4 w-4 ml-2" />
                    تصفية
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <div className="py-6">
                    <h3 className="text-lg font-semibold mb-4">تصفية المنتجات</h3>
                    
                    {/* Price Range */}
                    <div className="mb-6">
                      <h4 className="font-medium mb-2">نطاق السعر</h4>
                      <Slider
                        value={priceRange}
                        onValueChange={setPriceRange}
                        max={1000}
                        step={10}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-2">
                        <span>${priceRange[0]}</span>
                        <span>${priceRange[1]}</span>
                      </div>
                    </div>

                    <Separator className="my-4" />

                    {/* Colors */}
                    <div className="mb-6">
                      <h4 className="font-medium mb-3">الألوان</h4>
                      <div className="space-y-2">
                        {colors.map((color) => (
                          <div key={color} className="flex items-center space-x-2 space-x-reverse">
                            <Checkbox
                              id={`color-${color}`}
                              checked={selectedColors.includes(color)}
                              onCheckedChange={() => handleColorChange(color)}
                            />
                            <label
                              htmlFor={`color-${color}`}
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              {color}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator className="my-4" />

                    {/* Sizes */}
                    <div className="mb-6">
                      <h4 className="font-medium mb-3">المقاسات</h4>
                      <div className="space-y-2">
                        {sizes.map((size) => (
                          <div key={size} className="flex items-center space-x-2 space-x-reverse">
                            <Checkbox
                              id={`size-${size}`}
                              checked={selectedSizes.includes(size)}
                              onCheckedChange={() => handleSizeChange(size)}
                            />
                            <label
                              htmlFor={`size-${size}`}
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              {size}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            <div className="flex gap-8">
              {/* Desktop Sidebar */}
              <aside className="hidden md:block w-64 flex-shrink-0">
                <div 
                  className="sticky top-24 p-6 rounded-lg border"
                  style={{ 
                    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.8)',
                    borderColor: isDark ? '#374151' : '#d1d5db',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  <h3 className="font-semibold mb-4">تصفية المنتجات</h3>
                  
                  {/* Price Range */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-2">نطاق السعر</h4>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={1000}
                      step={10}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground mt-2">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>

                  <Separator className="my-4" />

                  {/* Colors */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">الألوان</h4>
                    <div className="space-y-2">
                      {colors.map((color) => (
                        <div key={color} className="flex items-center space-x-2 space-x-reverse">
                          <Checkbox
                            id={`desktop-color-${color}`}
                            checked={selectedColors.includes(color)}
                            onCheckedChange={() => handleColorChange(color)}
                          />
                          <label
                            htmlFor={`desktop-color-${color}`}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            {color}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator className="my-4" />

                  {/* Sizes */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">المقاسات</h4>
                    <div className="space-y-2">
                      {sizes.map((size) => (
                        <div key={size} className="flex items-center space-x-2 space-x-reverse">
                          <Checkbox
                            id={`desktop-size-${size}`}
                            checked={selectedSizes.includes(size)}
                            onCheckedChange={() => handleSizeChange(size)}
                          />
                          <label
                            htmlFor={`desktop-size-${size}`}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            {size}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>

              {/* Products Grid */}
              <div className="flex-1">
                <div className="mb-4">
                  <p 
                    className="text-sm text-muted-foreground"
                    style={{ color: isDark ? '#cbd5e1' : '#64748b' }}
                  >
                    عرض {Math.min(visibleProducts, filteredProducts.length)} من {filteredProducts.length} منتج
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {filteredProducts.slice(0, visibleProducts).map((product) => (
                    <Card 
                      key={product.id} 
                      className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-0 overflow-hidden"
                      style={{ 
                        backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.9)',
                        backdropFilter: 'blur(20px)',
                        boxShadow: isDark 
                          ? '0 8px 32px rgba(0, 0, 0, 0.3)' 
                          : '0 8px 32px rgba(0, 0, 0, 0.1)'
                      }}
                    >
                      <CardContent className="p-0">
                        {/* Image Section */}
                        <div className="relative overflow-hidden">
                          <Link href={`/products/${product.id}`}>
                            <div className="aspect-square overflow-hidden">
                              <Image
                                src={product.image}
                                alt={product.name}
                                width={300}
                                height={300}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                              />
                              {/* Overlay on hover */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                          </Link>
                          
                          {/* Favorite Button */}
                          <Button
                            variant="ghost"
                            size="sm"
                            className="absolute top-3 left-3 p-2 rounded-full bg-white/90 hover:bg-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
                            onClick={() => toggleFavorite(product.id)}
                          >
                            <Heart 
                              className={`h-4 w-4 transition-all duration-200 ${favorites.includes(product.id) ? 'fill-red-500 text-red-500 scale-110' : 'text-gray-600 hover:text-red-500'}`} 
                            />
                          </Button>
                          
                          {/* Badge */}
                          {(product as any).badge && (
                            <Badge 
                              className="absolute top-3 right-3 px-3 py-1 text-xs font-semibold shadow-lg"
                              style={{ 
                                backgroundColor: '#059669',
                                color: 'white'
                              }}
                            >
                              {(product as any).badge}
                            </Badge>
                          )}
                          
                          {/* Discount Badge */}
                          {(product as any).originalPrice && (
                            <div className="absolute top-0 left-0 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-br-lg shadow-lg">
                              -{Math.round((((product as any).originalPrice - product.price) / (product as any).originalPrice) * 100)}%
                            </div>
                          )}
                          
                          {/* Quick Add Button (appears on hover) */}
                          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                            <Button 
                              size="sm"
                              className="w-full bg-white/95 hover:bg-white text-gray-800 hover:text-green-600 shadow-lg hover:shadow-xl transition-all duration-200 font-medium"
                            >
                              <ShoppingCart className="h-4 w-4 ml-2" />
                              إضافة سريعة
                            </Button>
                          </div>
                        </div>
                        
                        {/* Content Section */}
                        <div className="p-5 space-y-4">
                          {/* Product Title */}
                          <Link href={`/products/${product.id}`}>
                            <h3 
                              className="font-bold text-lg leading-tight line-clamp-2 group-hover:text-green-600 transition-colors duration-200 cursor-pointer"
                              style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                            >
                              {product.name}
                            </h3>
                          </Link>
                          
                          {/* Product Description */}
                          <p 
                            className="text-sm leading-relaxed line-clamp-2"
                            style={{ color: isDark ? '#cbd5e1' : '#64748b' }}
                          >
                            {product.description}
                          </p>
                          
                          {/* Rating Section */}
                          <div className="flex items-center space-x-2 space-x-reverse">
                            <div className="flex items-center space-x-1 space-x-reverse">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 transition-colors duration-200 ${
                                    i < (product.rating || 0) 
                                      ? 'text-yellow-400 fill-current' 
                                      : isDark ? 'text-gray-600' : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span 
                              className="text-sm font-medium"
                              style={{ color: isDark ? '#cbd5e1' : '#64748b' }}
                            >
                              {product.rating || 0}
                            </span>
                            <span 
                              className="text-xs"
                              style={{ color: isDark ? '#94a3b8' : '#64748b' }}
                            >
                              ({product.reviews || 0} تقييم)
                            </span>
                          </div>
                          
                          {/* Price and Add to Cart */}
                          <div className="flex items-center justify-between pt-2">
                            <div className="flex items-center space-x-2 space-x-reverse">
                              <span 
                                className="text-xl font-bold"
                                style={{ color: '#059669' }}
                              >
                                ${product.price}
                              </span>
                              {(product as any).originalPrice && (
                                <span 
                                  className="text-sm line-through"
                                  style={{ color: isDark ? '#94a3b8' : '#64748b' }}
                                >
                                  ${(product as any).originalPrice}
                                </span>
                              )}
                            </div>
                            
                            <Button 
                              size="sm"
                              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
                            >
                              <ShoppingCart className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {visibleProducts < filteredProducts.length && (
                  <div className="text-center mt-8">
                    <Button
                      onClick={() => setVisibleProducts(prev => Math.min(prev + 12, filteredProducts.length))}
                      className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                    >
                      عرض المزيد ({filteredProducts.length - visibleProducts} منتج)
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </PatternBackground>
    </div>
  )
}