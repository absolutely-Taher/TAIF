"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Star, ShoppingCart, Share2, ArrowLeft, Minus, Plus, Moon, Sun } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"
import { extendedProducts } from "@/lib/extended-products"
import { useTheme } from "next-themes"
import Image from "next/image"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { PatternBackground } from "@/components/landing/pattern-background"

const products = extendedProducts

export default function ProductDetailsPage() {
  const { theme, setTheme } = useTheme()
  const isDark = theme === 'dark'
  
  const params = useParams()
  const router = useRouter()
  const [selectedSize, setSelectedSize] = useState("")
  const [selectedColor, setSelectedColor] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  const product = products.find(p => p.id === params.id as string)

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">المنتج غير موجود</h1>
          <Button onClick={() => router.push('/products')}>
            العودة إلى المنتجات
          </Button>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    // Add to cart logic here
    console.log('Added to cart:', { product, size: selectedSize, color: selectedColor, quantity })
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      // You could show a toast notification here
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
            {/* Breadcrumb */}
            <div className="flex items-center space-x-2 space-x-reverse mb-6">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => router.back()}
                className="flex items-center"
              >
                <ArrowLeft className="h-4 w-4 ml-2" />
                العودة
              </Button>
              <span 
                className="text-sm text-muted-foreground"
                style={{ color: isDark ? '#cbd5e1' : '#64748b' }}
              >
                المنتجات / {product.category} / {product.name}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
              {/* Product Images */}
              <div className="lg:col-span-2 space-y-4">
                <div 
                  className="aspect-square rounded-xl overflow-hidden shadow-lg border"
                  style={{ 
                    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.9)',
                    borderColor: isDark ? '#374151' : '#e5e7eb'
                  }}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={600}
                    height={600}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                {/* Additional Images */}
                <div className="grid grid-cols-4 gap-3">
                  {[product.image, product.image, product.image, product.image].map((img, index) => (
                    <div 
                      key={index}
                      className="aspect-square rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-all duration-200 border hover:border-green-500"
                      style={{ 
                        backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? '#374151' : '#e5e7eb'
                      }}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} ${index + 1}`}
                        width={150}
                        height={150}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Info */}
              <div className="lg:col-span-3 space-y-8">
                <div className="space-y-4">
                  {(product as any).badge && (
                    <div className="flex justify-start">
                      <Badge 
                        className="px-3 py-1 text-sm font-medium"
                        style={{ backgroundColor: '#059669' }}
                      >
                        {(product as any).badge}
                      </Badge>
                    </div>
                  )}
                  <div className="space-y-3">
                    <h1 
                      className="text-4xl lg:text-5xl font-bold leading-tight"
                      style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                    >
                      {product.name}
                    </h1>
                    <p 
                      className="text-lg leading-relaxed max-w-2xl"
                      style={{ color: isDark ? '#cbd5e1' : '#64748b' }}
                    >
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-3 space-x-reverse">
                  <div className="flex items-center space-x-1 space-x-reverse">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-6 w-6 ${
                          i < (product.rating || 0) 
                            ? 'text-yellow-400 fill-current' 
                            : isDark ? 'text-gray-600' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <span 
                      className="text-lg font-medium"
                      style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                    >
                      {product.rating || 0}
                    </span>
                    <span 
                      className="text-sm"
                      style={{ color: isDark ? '#cbd5e1' : '#64748b' }}
                    >
                      ({product.reviews || 0} تقييم)
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center space-x-4 space-x-reverse flex-wrap gap-2">
                  <span 
                    className="text-4xl lg:text-5xl font-bold"
                    style={{ color: '#059669' }}
                  >
                    ${product.price}
                  </span>
                  {(product as any).originalPrice && (
                    <span 
                      className="text-2xl text-muted-foreground line-through"
                      style={{ color: isDark ? '#94a3b8' : '#64748b' }}
                    >
                      ${(product as any).originalPrice}
                    </span>
                  )}
                  {(product as any).originalPrice && (
                    <Badge 
                      variant="destructive" 
                      className="px-3 py-1 text-sm font-medium"
                    >
                      خصم {Math.round((((product as any).originalPrice - product.price) / (product as any).originalPrice) * 100)}%
                    </Badge>
                  )}
                </div>

                {/* Colors */}
                {product.colors && product.colors.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <h3 
                        className="text-lg font-semibold"
                        style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                      >
                        الألوان المتاحة:
                      </h3>
                      <div className="h-px flex-1 bg-gradient-to-r from-green-500/20 to-transparent"></div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {product.colors.map((color) => (
                        <Button
                          key={color}
                          variant={selectedColor === color ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedColor(color)}
                          className={`min-w-[80px] h-10 transition-all duration-200 ${
                            selectedColor === color 
                              ? 'ring-2 ring-green-500 ring-offset-2 ring-offset-background' 
                              : 'hover:border-green-500'
                          }`}
                          style={{ 
                            backgroundColor: selectedColor === color ? '#059669' : isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.8)',
                            borderColor: selectedColor === color ? '#059669' : isDark ? '#374151' : '#d1d5db'
                          }}
                        >
                          {color}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sizes */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <h3 
                        className="text-lg font-semibold"
                        style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                      >
                        المقاسات المتاحة:
                      </h3>
                      <div className="h-px flex-1 bg-gradient-to-r from-green-500/20 to-transparent"></div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {product.sizes.map((size) => (
                        <Button
                          key={size}
                          variant={selectedSize === size ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedSize(size)}
                          className={`min-w-[60px] h-12 text-lg font-medium transition-all duration-200 ${
                            selectedSize === size 
                              ? 'ring-2 ring-green-500 ring-offset-2 ring-offset-background' 
                              : 'hover:border-green-500'
                          }`}
                          style={{ 
                            backgroundColor: selectedSize === size ? '#059669' : isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.8)',
                            borderColor: selectedSize === size ? '#059669' : isDark ? '#374151' : '#d1d5db'
                          }}
                        >
                          {size}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <h3 
                      className="text-lg font-semibold"
                      style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                    >
                      الكمية:
                    </h3>
                    <div className="h-px flex-1 bg-gradient-to-r from-green-500/20 to-transparent"></div>
                  </div>
                  <div className="flex items-center space-x-4 space-x-reverse">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                      className="w-12 h-12 p-0 rounded-full hover:bg-green-50 hover:border-green-500 transition-all duration-200"
                      style={{ 
                        borderColor: isDark ? '#374151' : '#d1d5db',
                        backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.8)'
                      }}
                    >
                      <Minus className="h-5 w-5" />
                    </Button>
                    <div 
                      className="w-16 h-12 flex items-center justify-center rounded-lg border"
                      style={{ 
                        borderColor: isDark ? '#374151' : '#d1d5db',
                        backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.8)'
                      }}
                    >
                      <span 
                        className="text-xl font-bold"
                        style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                      >
                        {quantity}
                      </span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(prev => prev + 1)}
                      className="w-12 h-12 p-0 rounded-full hover:bg-green-50 hover:border-green-500 transition-all duration-200"
                      style={{ 
                        borderColor: isDark ? '#374151' : '#d1d5db',
                        backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.8)'
                      }}
                    >
                      <Plus className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <h3 
                      className="text-lg font-semibold"
                      style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                    >
                      الإجراءات:
                    </h3>
                    <div className="h-px flex-1 bg-gradient-to-r from-green-500/20 to-transparent"></div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      onClick={handleAddToCart}
                      className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                      <ShoppingCart className="h-6 w-6 ml-2" />
                      إضافة إلى السلة
                    </Button>
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setIsFavorite(!isFavorite)}
                        className="w-14 h-14 rounded-xl hover:bg-red-50 hover:border-red-500 transition-all duration-200"
                        style={{ 
                          borderColor: isDark ? '#374151' : '#d1d5db',
                          backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.8)'
                        }}
                      >
                        <Heart 
                          className={`h-6 w-6 transition-all duration-200 ${isFavorite ? 'fill-red-500 text-red-500 scale-110' : 'text-gray-600'}`} 
                        />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={handleShare}
                        className="w-14 h-14 rounded-xl hover:bg-blue-50 hover:border-blue-500 transition-all duration-200"
                        style={{ 
                          borderColor: isDark ? '#374151' : '#d1d5db',
                          backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.8)'
                        }}
                      >
                        <Share2 className="h-6 w-6 text-gray-600" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="space-y-6 pt-8">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <h3 
                      className="text-lg font-semibold"
                      style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                    >
                      معلومات إضافية:
                    </h3>
                    <div className="h-px flex-1 bg-gradient-to-r from-green-500/20 to-transparent"></div>
                  </div>
                  <div 
                    className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 rounded-xl border"
                    style={{ 
                      backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.8)',
                      borderColor: isDark ? '#374151' : '#e5e7eb'
                    }}
                  >
                    <div className="space-y-2">
                      <span 
                        className="text-sm font-semibold text-muted-foreground"
                        style={{ color: isDark ? '#94a3b8' : '#64748b' }}
                      >
                        التصنيف:
                      </span>
                      <span 
                        className="text-base font-medium block"
                        style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                      >
                        {product.category}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <span 
                        className="text-sm font-semibold text-muted-foreground"
                        style={{ color: isDark ? '#94a3b8' : '#64748b' }}
                      >
                        التوفر:
                      </span>
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span 
                          className="text-base font-medium text-green-600"
                        >
                          متوفر
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Details Tabs */}
            <div className="mt-20">
              <div className="text-center mb-8">
                <h2 
                  className="text-3xl font-bold mb-2"
                  style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                >
                  تفاصيل المنتج
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-600 mx-auto rounded-full"></div>
              </div>
              
              <Tabs defaultValue="description" className="w-full">
                <TabsList 
                  className="grid w-full grid-cols-3 h-14 rounded-xl"
                  style={{ 
                    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.8)',
                    borderColor: isDark ? '#374151' : '#d1d5db',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  <TabsTrigger 
                    value="description"
                    className="text-base font-medium data-[state=active]:bg-green-600 data-[state=active]:text-white transition-all duration-200"
                  >
                    الوصف
                  </TabsTrigger>
                  <TabsTrigger 
                    value="specifications"
                    className="text-base font-medium data-[state=active]:bg-green-600 data-[state=active]:text-white transition-all duration-200"
                  >
                    المواصفات
                  </TabsTrigger>
                  <TabsTrigger 
                    value="reviews"
                    className="text-base font-medium data-[state=active]:bg-green-600 data-[state=active]:text-white transition-all duration-200"
                  >
                    التقييمات
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="description" className="mt-8">
                  <Card 
                    className="rounded-xl border-0 shadow-lg"
                    style={{ 
                      backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.8)',
                      borderColor: isDark ? '#374151' : '#d1d5db',
                      backdropFilter: 'blur(10px)'
                    }}
                  >
                    <CardContent className="p-8">
                      <div className="space-y-4">
                        <h3 
                          className="text-xl font-semibold mb-4"
                          style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                        >
                          وصف المنتج
                        </h3>
                        <p 
                          className="text-lg leading-relaxed"
                          style={{ color: isDark ? '#cbd5e1' : '#64748b' }}
                        >
                          {product.description}
                        </p>
                        <div className="pt-4 border-t" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
                          <p 
                            className="text-sm text-muted-foreground"
                            style={{ color: isDark ? '#94a3b8' : '#64748b' }}
                          >
                            تم تصميم هذا المنتج بعناية فائقة ليوفر لك أفضل تجربة استخدام مع ضمان الجودة العالية.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="specifications" className="mt-8">
                  <Card 
                    className="rounded-xl border-0 shadow-lg"
                    style={{ 
                      backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.8)',
                      borderColor: isDark ? '#374151' : '#d1d5db',
                      backdropFilter: 'blur(10px)'
                    }}
                  >
                    <CardContent className="p-8">
                      <div className="space-y-6">
                        <h3 
                          className="text-xl font-semibold mb-6"
                          style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                        >
                          مواصفات المنتج
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="flex justify-between items-center py-3 border-b" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
                              <span 
                                className="font-medium"
                                style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                              >
                                المادة:
                              </span>
                              <span 
                                className="text-muted-foreground"
                                style={{ color: isDark ? '#cbd5e1' : '#64748b' }}
                              >
                                قطن 100%
                              </span>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
                              <span 
                                className="font-medium"
                                style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                              >
                                البلد المصنع:
                              </span>
                              <span 
                                className="text-muted-foreground"
                                style={{ color: isDark ? '#cbd5e1' : '#64748b' }}
                              >
                                السعودية
                              </span>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="flex justify-between items-center py-3 border-b" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
                              <span 
                                className="font-medium"
                                style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                              >
                                الوزن:
                              </span>
                              <span 
                                className="text-muted-foreground"
                                style={{ color: isDark ? '#cbd5e1' : '#64748b' }}
                              >
                                250 جرام
                              </span>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
                              <span 
                                className="font-medium"
                                style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                              >
                                العمر الافتراضي:
                              </span>
                              <span 
                                className="text-muted-foreground"
                                style={{ color: isDark ? '#cbd5e1' : '#64748b' }}
                              >
                                5 سنوات
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="reviews" className="mt-8">
                  <Card 
                    className="rounded-xl border-0 shadow-lg"
                    style={{ 
                      backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.8)',
                      borderColor: isDark ? '#374151' : '#d1d5db',
                      backdropFilter: 'blur(10px)'
                    }}
                  >
                    <CardContent className="p-8">
                      <div className="text-center py-12">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                          <Star className="h-8 w-8 text-green-600" />
                        </div>
                        <h3 
                          className="text-xl font-semibold mb-2"
                          style={{ color: isDark ? '#f1f5f9' : '#10182b' }}
                        >
                          لا توجد تقييمات بعد
                        </h3>
                        <p 
                          className="text-muted-foreground mb-6"
                          style={{ color: isDark ? '#cbd5e1' : '#64748b' }}
                        >
                          كن أول من يقيم هذا المنتج!
                        </p>
                        <Button 
                          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2"
                        >
                          كتابة تقييم
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </main>
      </PatternBackground>
    </div>
  )
}