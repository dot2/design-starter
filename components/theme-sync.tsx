"use client"

import { useTheme } from "next-themes"
import { useEffect } from "react"

export function ThemeSync() {
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    // Only listen to system preference changes when theme is set to "system"
    if (theme !== "system") {
      return
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")

    const handleChange = () => {
      // When system preference changes and theme is "system",
      // directly update the DOM class to match the system preference
      // This ensures immediate synchronization
      const htmlElement = document.documentElement
      if (mediaQuery.matches) {
        htmlElement.classList.add("dark")
      } else {
        htmlElement.classList.remove("dark")
      }
      // Also trigger next-themes to update its internal state
      // by setting the theme to system again
      setTheme("system")
    }

    // Check initial preference and apply if needed
    handleChange()

    // Listen for changes
    mediaQuery.addEventListener("change", handleChange)

    return () => {
      mediaQuery.removeEventListener("change", handleChange)
    }
  }, [theme, setTheme])

  return null
}

