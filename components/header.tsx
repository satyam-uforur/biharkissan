"use client"

import { LanguageSelector } from "./language-selector"

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary/10 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
              <svg className="w-7 h-7 text-white" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 55 Q50 35 70 55 Q50 75 30 55" fill="currentColor" opacity="0.7" />
                <circle cx="50" cy="50" r="8" fill="currentColor" />
                <circle cx="35" cy="65" r="4" fill="currentColor" opacity="0.6" />
                <circle cx="65" cy="65" r="4" fill="currentColor" opacity="0.6" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-foreground">Bihar Krishi AI</h1>
              <p className="text-xs text-muted-foreground">Smart Farming Solutions</p>
            </div>
          </div>

          <LanguageSelector />
        </div>
      </div>
    </header>
  )
}
