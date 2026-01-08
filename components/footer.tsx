"use client"

import { useEffect, useState } from "react"
import type { Language } from "./language-selector"

const footerContent = {
  en: {
    title: "Bihar Krishi AI – Smart Farming Advice in Your Local Language",
    tagline: "Made with care for farmers in Bihar and Eastern India",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  hi: {
    title: "बिहार कृषि AI – आपकी भाषा में स्मार्ट खेती की सलाह",
    tagline: "बिहार और पूर्वी भारत के किसानों के लिए प्रेम से बनाया गया",
    links: [
      { label: "गोपनीयता", href: "#" },
      { label: "शर्तें", href: "#" },
      { label: "संपर्क", href: "#" },
    ],
  },
  mai: {
    title: "बिहार कृषि AI – अपन भाषा में खेती के सलाह",
    tagline: "बिहार आ पूर्वी भारत के किसान के लिए प्रेम सँ बनलै गेल",
    links: [
      { label: "गोपनीयता", href: "#" },
      { label: "शर्तें", href: "#" },
      { label: "संपर्क", href: "#" },
    ],
  },
  bho: {
    title: "बिहार कृषि AI – अपने भाषा में खेती की सलाह",
    tagline: "बिहार आ पूर्वी भारत के किसान के लिए प्रेम से बनाय गईल",
    links: [
      { label: "गोपनीयता", href: "#" },
      { label: "शर्तें", href: "#" },
      { label: "संपर्क", href: "#" },
    ],
  },
}

export function Footer() {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("language") as Language | null
      if (stored) setLanguage(stored)

      const handleLanguageChange = (e: Event) => {
        const customEvent = e as CustomEvent
        setLanguage(customEvent.detail.language)
      }

      window.addEventListener("languageChange", handleLanguageChange)
      return () => window.removeEventListener("languageChange", handleLanguageChange)
    }
  }, [])

  const content = footerContent[language]

  return (
    <footer className="bg-foreground/2 border-t border-primary/10 mt-16 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="text-center fade-up">
          <p className="text-foreground/80 font-semibold mb-2">{content.title}</p>
          <p className="text-sm text-muted-foreground mb-6">{content.tagline}</p>

          <div className="flex justify-center gap-6 text-sm">
            {content.links.map((link, idx) => (
              <a key={idx} href={link.href} className="text-muted-foreground hover:text-primary transition">
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-primary/10 text-xs text-muted-foreground">
            <p>&copy; 2025 Bihar Krishi AI. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
