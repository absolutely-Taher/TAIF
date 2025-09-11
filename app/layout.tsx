import type React from "react"
import type { Metadata } from "next"
import { Cairo } from "next/font/google"
import { Tajawal } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { ToastProvider } from "@/components/shared/toast-provider"
import { FontLoader } from "@/components/font-loader"
import "./globals.css"
import { Suspense } from "react"

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
  fallback: ["system-ui", "arial", "sans-serif"],
  preload: true,
})

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
  variable: "--font-tajawal",
  display: "swap",
  fallback: ["system-ui", "arial", "sans-serif"],
  preload: true,
})

export const metadata: Metadata = {
  title: "TAIF - منصة التجارة العربية",
  description: "منصة TAIF للتجارة الإلكترونية - بناء وبيع البضائع للتجار المستقلين",
  generator: "TAIF Platform",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@200;300;400;500;600;700;800;900&family=Tajawal:wght@200;300;400;500;700;800;900&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className={`font-sans ${cairo.variable} ${tajawal.variable} ${GeistMono.variable}`}>
        <FontLoader />
        <Suspense fallback={null}>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
            {children}
          </ThemeProvider>
        </Suspense>
        <ToastProvider />
        <Analytics />
      </body>
    </html>
  )
}
