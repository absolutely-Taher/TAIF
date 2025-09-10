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
        window.location.href = "/admin"
      } else if (formData.role === "trader") {
        // Check if trader is pending or approved
        const isPending = formData.email.includes("pending")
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
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label>نوع الحساب</Label>
        <div className="flex gap-2">
          <Button
            type="button"
            variant={formData.role === "trader" ? "default" : "outline"}
            size="sm"
            onClick={() => setFormData((prev) => ({ ...prev, role: "trader" }))}
            disabled={isLoading}
            className="flex-1"
          >
            تاجر
          </Button>
          <Button
            type="button"
            variant={formData.role === "admin" ? "default" : "outline"}
            size="sm"
            onClick={() => setFormData((prev) => ({ ...prev, role: "admin" }))}
            disabled={isLoading}
            className="flex-1"
          >
            مدير
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">البريد الإلكتروني</Label>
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
        <Label htmlFor="password">كلمة السر</Label>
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

      <div className="flex items-center justify-between">
        <Link href="/auth/forgot-password" className="text-sm text-primary hover:underline">
          نسيت كلمة السر؟
        </Link>
      </div>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            بيتم تسجيل الدخول...
          </>
        ) : (
          "تسجيل الدخول"
        )}
      </Button>

      <div className="text-center text-sm text-muted-foreground">
        <p>للتجربة:</p>
        <p>تاجر: trader@example.com</p>
        <p>مدير: admin@taif.com</p>
      </div>
    </form>
  )
}
