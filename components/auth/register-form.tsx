"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Eye, EyeOff, Loader2 } from "lucide-react"

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    brandName: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  })

  const validatePhone = (phone: string) => {
    const egyptianPhoneRegex = /^01[0-9]{9}$/
    return egyptianPhoneRegex.test(phone)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Validation
    if (formData.password.length < 8) {
      setError("كلمة السر لازم تكون 8 حروف على الأقل")
      setIsLoading(false)
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError("كلمة السر مش متطابقة")
      setIsLoading(false)
      return
    }

    if (!validatePhone(formData.phone)) {
      setError("رقم الموبايل لازم يبدأ بـ 01 ويكون 11 رقم")
      setIsLoading(false)
      return
    }

    if (!formData.agreeToTerms) {
      setError("لازم توافق على الشروط والأحكام")
      setIsLoading(false)
      return
    }

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 3000))
      setSuccess(true)
    } catch (err) {
      setError("حصل خطأ في إنشاء الحساب. جرب تاني.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  if (success) {
    return (
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading text-xl font-semibold">تم إنشاء الحساب. سجل الدخول.</h3>
        <p className="text-muted-foreground">
          حسابك تم إنشاؤه بنجاح. دلوقتي تقدر تسجل الدخول وتنتظر موافقة الإدارة عشان تبدأ البيع.
        </p>
        <Button asChild>
          <a href="/login">تسجيل الدخول</a>
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <Alert variant="destructive" className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950">
          <AlertDescription className="text-red-800 dark:text-red-200">{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <Label htmlFor="name" className="text-sm font-semibold text-foreground">الاسم *</Label>
          <Input
            id="name"
            name="name"
            placeholder="ادخل اسمك"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={isLoading}
            className="h-12 text-base border-2 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-muted-foreground/50"
          />
        </div>

        <div className="space-y-3">
          <Label htmlFor="email" className="text-sm font-semibold text-foreground">البريد الإلكتروني *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="example@domain.com"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={isLoading}
            className="h-12 text-base border-2 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-muted-foreground/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <Label htmlFor="phone" className="text-sm font-semibold text-foreground">رقم الموبايل *</Label>
          <Input
            id="phone"
            name="phone"
            placeholder="01xxxxxxxxx"
            value={formData.phone}
            onChange={handleChange}
            required
            disabled={isLoading}
            className="h-12 text-base border-2 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-muted-foreground/50"
          />
          <p className="text-xs text-muted-foreground">لازم يبدأ بـ 01 ويكون 11 رقم</p>
        </div>

        <div className="space-y-3">
          <Label htmlFor="brandName" className="text-sm font-semibold text-foreground">اسم البراند (اختياري)</Label>
          <Input
            id="brandName"
            name="brandName"
            placeholder="اسم البراند بتاعك"
            value={formData.brandName}
            onChange={handleChange}
            disabled={isLoading}
            className="h-12 text-base border-2 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-muted-foreground/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <Label htmlFor="password" className="text-sm font-semibold text-foreground">كلمة السر *</Label>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="8 حروف على الأقل"
              value={formData.password}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="h-12 pl-4 pr-12 text-base border-2 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-muted-foreground/50"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-muted/50 rounded-full"
              onClick={() => setShowPassword(!showPassword)}
              disabled={isLoading}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
              ) : (
                <Eye className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
              )}
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          <Label htmlFor="confirmPassword" className="text-sm font-semibold text-foreground">تأكيد كلمة السر *</Label>
          <div className="relative">
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="أعد كتابة كلمة السر"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="h-12 pl-4 pr-12 text-base border-2 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-muted-foreground/50"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-muted/50 rounded-full"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              disabled={isLoading}
            >
              {showConfirmPassword ? (
                <EyeOff className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
              ) : (
                <Eye className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Terms and Conditions */}
      <div className="flex items-start space-x-3 space-x-reverse">
        <Checkbox
          id="agreeToTerms"
          checked={formData.agreeToTerms}
          onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, agreeToTerms: checked as boolean }))}
          disabled={isLoading}
          className="mt-1"
        />
        <Label htmlFor="agreeToTerms" className="text-sm text-muted-foreground leading-relaxed">
          أوافق على{" "}
          <a href="/terms" className="text-primary hover:text-primary/80 hover:underline font-medium transition-colors duration-200" target="_blank" rel="noreferrer">
            شروط الاستخدام
          </a>{" "}
          و{" "}
          <a href="/privacy" className="text-primary hover:text-primary/80 hover:underline font-medium transition-colors duration-200" target="_blank" rel="noreferrer">
            سياسة الخصوصية
          </a>
        </Label>
      </div>

      <Button 
        type="submit" 
        className="w-full h-12 text-base font-semibold bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 disabled:transform-none disabled:opacity-50" 
        disabled={isLoading || !formData.agreeToTerms}
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            بيتم إنشاء الحساب...
          </>
        ) : (
          "إنشاء الحساب"
        )}
      </Button>
    </form>
  )
}
