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
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">الاسم *</Label>
          <Input
            id="name"
            name="name"
            placeholder="ادخل اسمك"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">البريد الإلكتروني *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="example@domain.com"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">رقم الموبايل *</Label>
          <Input
            id="phone"
            name="phone"
            placeholder="01xxxxxxxxx"
            value={formData.phone}
            onChange={handleChange}
            required
            disabled={isLoading}
          />
          <p className="text-xs text-muted-foreground">لازم يبدأ بـ 01 ويكون 11 رقم</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="brandName">اسم البراند (اختياري)</Label>
          <Input
            id="brandName"
            name="brandName"
            placeholder="اسم البراند بتاعك"
            value={formData.brandName}
            onChange={handleChange}
            disabled={isLoading}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="password">كلمة السر *</Label>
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
                className="pl-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute left-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Eye className="h-4 w-4 text-muted-foreground" />
                )}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">تأكيد كلمة السر *</Label>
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
                className="pl-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute left-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                disabled={isLoading}
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Eye className="h-4 w-4 text-muted-foreground" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Terms and Conditions */}
      <div className="flex items-center space-x-2 space-x-reverse">
        <Checkbox
          id="agreeToTerms"
          checked={formData.agreeToTerms}
          onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, agreeToTerms: checked as boolean }))}
          disabled={isLoading}
        />
        <Label htmlFor="agreeToTerms" className="text-sm">
          أوافق على{" "}
          <a href="/terms" className="text-primary hover:underline" target="_blank" rel="noreferrer">
            شروط الاستخدام
          </a>{" "}
          و{" "}
          <a href="/privacy" className="text-primary hover:underline" target="_blank" rel="noreferrer">
            سياسة الخصوصية
          </a>
        </Label>
      </div>

      <Button type="submit" className="w-full" disabled={isLoading || !formData.agreeToTerms}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            بيتم إنشاء الحساب...
          </>
        ) : (
          "إنشاء الحساب"
        )}
      </Button>
    </form>
  )
}
