"use client"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

interface DashboardPatternBackgroundProps {
  children: React.ReactNode
  className?: string
  color?: "green" | "red"
}

export function DashboardPatternBackground({ 
  children, 
  className = "",
  color = "green"
}: DashboardPatternBackgroundProps) {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className={className}>{children}</div>
  }

  const isDark = theme === "dark"
  
  // Dynamic colors based on theme and dashboard type
  const patternColor = color === "red" 
    ? (isDark ? "#ef4444" : "#dc2626") // Red colors
    : (isDark ? "#10b981" : "#059669") // Green colors
  
  const backgroundColor = isDark ? "#1e293b" : "#f8fafc"

  return (
    <div className={`relative ${className}`}>
      {/* Solid Background */}
      <div 
        className="absolute inset-0" 
        style={{ backgroundColor }}
      ></div>
      
      {/* Hexagon Honeycomb Pattern */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='${encodeURIComponent(patternColor)}' fill-opacity='${isDark ? '0.12' : '0.15'}' stroke='${encodeURIComponent(patternColor)}' stroke-width='1.5' stroke-opacity='${isDark ? '0.25' : '0.35'}'%3E%3Cpath d='M100 20L150 45L150 95L100 120L50 95L50 45Z'/%3E%3Cpath d='M100 120L150 145L150 195L100 220L50 195L50 145Z'/%3E%3Cpath d='M0 70L50 95L50 145L0 170L-50 145L-50 95Z'/%3E%3Cpath d='M200 70L150 95L150 145L200 170L250 145L250 95Z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }}></div>
      </div>
      
      {/* Hexagon Grid Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='150' height='150' viewBox='0 0 150 150' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='${encodeURIComponent(patternColor)}' stroke-width='2' stroke-opacity='${isDark ? '0.3' : '0.4'}'%3E%3Cpath d='M75 10L115 32L115 82L75 104L35 82L35 32Z'/%3E%3Cpath d='M75 104L115 126L115 176L75 198L35 176L35 126Z'/%3E%3Cpath d='M0 57L40 79L40 129L0 151L-40 129L-40 79Z'/%3E%3Cpath d='M150 57L110 79L110 129L150 151L190 129L190 79Z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }}></div>
      </div>
      
      {/* Hexagon Dots Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='${encodeURIComponent(patternColor)}' fill-opacity='${isDark ? '0.2' : '0.25'}'%3E%3Ccircle cx='60' cy='60' r='10'/%3E%3Ccircle cx='30' cy='30' r='8'/%3E%3Ccircle cx='90' cy='30' r='8'/%3E%3Ccircle cx='30' cy='90' r='8'/%3E%3Ccircle cx='90' cy='90' r='8'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }}></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
