"use client"

import { useEffect, useState } from "react"

export function FontLoader() {
  const [fontsLoaded, setFontsLoaded] = useState(false)

  useEffect(() => {
    // Check if fonts are already loaded
    if (document.fonts && document.fonts.check) {
      const checkFonts = async () => {
        try {
          // Check if Cairo font is loaded
          const cairoLoaded = document.fonts.check('16px Cairo')
          const tajawalLoaded = document.fonts.check('16px Tajawal')
          
          if (cairoLoaded && tajawalLoaded) {
            setFontsLoaded(true)
            return
          }

          // Wait for fonts to load
          await document.fonts.ready
          setFontsLoaded(true)
        } catch (error) {
          console.warn('Font loading error:', error)
          // Fallback to system fonts
          setFontsLoaded(true)
        }
      }

      checkFonts()
    } else {
      // Fallback for browsers without Font Loading API
      setFontsLoaded(true)
    }
  }, [])

  return (
    <style jsx global>{`
      body {
        font-family: ${fontsLoaded 
          ? 'var(--font-cairo), "Cairo", "Segoe UI", "Tahoma", "Arial", sans-serif' 
          : '"Segoe UI", "Tahoma", "Arial", sans-serif'
        };
      }
      
      .font-heading {
        font-family: ${fontsLoaded 
          ? 'var(--font-tajawal), "Tajawal", "Segoe UI", "Tahoma", "Arial", sans-serif' 
          : '"Segoe UI", "Tahoma", "Arial", sans-serif'
        };
      }
    `}</style>
  )
}
