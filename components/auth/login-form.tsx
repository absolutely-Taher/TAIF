"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import Link from "next/link"

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "trader" as "trader" | "admin",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock authentication logic based on role
      if (formData.role === "admin" && formData.email === "admin@taif.com") {
        if (typeof window !== "undefined") {
          localStorage.setItem(
            "taif_session",
            JSON.stringify({ role: "admin", email: formData.email, name: "مدير النظام" }),
          )
        }
        window.location.href = "/admin"
      } else if (formData.role === "trader") {
        // Check if trader is pending or approved
        const isPending = formData.email.includes("pending")
        if (typeof window !== "undefined") {
          localStorage.setItem(
            "taif_session",
            JSON.stringify({ role: "trader", email: formData.email, name: "تاجر", status: isPending ? "pending" : "approved" }),
          )
        }
        if (isPending) {
          window.location.href = "/trader?state=pending"
        } else {
          window.location.href = "/trader"
        }
      } else {
        setError("بيانات الدخول مش صحيحة")
      }
    } catch (err) {
      setError("حصل خطأ في تسجيل الدخول. جرب تاني.")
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

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <Alert variant="destructive" className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950">
          <AlertDescription className="text-red-800 dark:text-red-200">{error}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-3">
        <Label className="text-sm font-semibold text-foreground">نوع الحساب</Label>
        <div className="flex gap-3 p-1 rounded-lg bg-muted/50">
          <Button
            type="button"
            variant={formData.role === "trader" ? "default" : "ghost"}
            size="sm"
            onClick={() => setFormData((prev) => ({ ...prev, role: "trader" }))}
            disabled={isLoading}
            className={`flex-1 transition-all duration-200 ${
              formData.role === "trader" 
                ? "bg-primary text-primary-foreground shadow-sm" 
                : "hover:bg-muted-foreground/20"
            }`}
          >
            تاجر
          </Button>
          <Button
            type="button"
            variant={formData.role === "admin" ? "default" : "ghost"}
            size="sm"
            onClick={() => setFormData((prev) => ({ ...prev, role: "admin" }))}
            disabled={isLoading}
            className={`flex-1 transition-all duration-200 ${
              formData.role === "admin" 
                ? "bg-primary text-primary-foreground shadow-sm" 
                : "hover:bg-muted-foreground/20"
            }`}
          >
            مدير
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <Label htmlFor="email" className="text-sm font-semibold text-foreground">البريد الإلكتروني</Label>
        <div className="relative">
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="example@domain.com"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={isLoading}
            className="h-12 pl-4 pr-4 text-base border-2 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-muted-foreground/50"
          />
        </div>
      </div>

      <div className="space-y-3">
        <Label htmlFor="password" className="text-sm font-semibold text-foreground">كلمة السر</Label>
        <div className="relative">
          <Input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="ادخل كلمة السر"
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

      <div className="flex items-center justify-end">
        <Link 
          href="/auth/forgot-password" 
          className="text-sm text-primary hover:text-primary/80 hover:underline font-medium transition-colors duration-200"
        >
          نسيت كلمة السر؟
        </Link>
      </div>

      <Button 
        type="submit" 
        className="w-full h-12 text-base font-semibold bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 disabled:transform-none disabled:opacity-50" 
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            بيتم تسجيل الدخول...
          </>
        ) : (
          "تسجيل الدخول"
        )}
      </Button>

      <div className="mt-6 p-4 rounded-lg bg-muted/30 border border-muted/50">
        <div className="text-center text-sm">
          <p className="font-medium text-foreground mb-2">للتجربة:</p>
          <div className="space-y-1 text-muted-foreground">
            <p>تاجر: trader@example.com</p>
            <p>مدير: admin@taif.com</p>
          </div>
        </div>
      </div>
    </form>
  )
}
