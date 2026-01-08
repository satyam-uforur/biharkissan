"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Globe } from "lucide-react"

export type Language = "en" | "hi" | "mai" | "bho"

const languages = {
  en: { label: "English", flag: "🇺🇸" },
  hi: { label: "हिंदी", flag: "🇮🇳" },
  mai: { label: "मैथिली", flag: "🌾" },
  bho: { label: "भोजपुरी", flag: "🌿" },
}

export function LanguageSelector() {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("language") as Language | null
      if (stored && stored in languages) {
        setLanguage(stored)
      }
    }
  }, [])

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang)
    if (typeof window !== "undefined") {
      localStorage.setItem("language", lang)
    }
    // Dispatch custom event for other components
    window.dispatchEvent(new CustomEvent("languageChange", { detail: { language: lang } }))
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 border-primary/30 hover:bg-primary/5 bg-transparent">
          <Globe className="w-4 h-4" />
          <span>{languages[language].flag}</span>
          <span className="hidden sm:inline">{languages[language].label}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        {Object.entries(languages).map(([code, { label, flag }]) => (
          <DropdownMenuItem
            key={code}
            onClick={() => handleLanguageChange(code as Language)}
            className="cursor-pointer gap-2"
          >
            <span>{flag}</span>
            <span>{label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
