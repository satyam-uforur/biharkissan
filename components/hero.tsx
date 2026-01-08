"use client"

import { useEffect, useState } from "react"
import type { Language } from "./language-selector"

const heroContent = {
  en: {
    title: "Smart Farming Advice in Your Language",
    subtitle: "Get instant expert agricultural guidance using AI - in Maithili, Bhojpuri, Hindi, or English",
    features: [
      { icon: "🎤", title: "Voice Input", desc: "Speak in your local language" },
      { icon: "🤖", title: "AI Analysis", desc: "Instant expert recommendations" },
      { icon: "🌾", title: "Local Expertise", desc: "Advice for Bihar farming" },
    ],
  },
  hi: {
    title: "अपनी भाषा में स्मार्ट खेती की सलाह",
    subtitle: "कृत्रिम बुद्धिमत्ता का उपयोग करके तुरंत विशेषज्ञ कृषि मार्गदर्शन प्राप्त करें",
    features: [
      { icon: "🎤", title: "वॉयस इनपुट", desc: "अपनी स्थानीय भाषा में बोलें" },
      { icon: "🤖", title: "AI विश्लेषण", desc: "तुरंत विशेषज्ञ सुझाव" },
      { icon: "🌾", title: "स्थानीय विशेषज्ञता", desc: "बिहार की खेती के लिए सलाह" },
    ],
  },
  mai: {
    title: "अपन भाषा में खेती के सलाह",
    subtitle: "कृत्रिम बुद्धिमत्ताक प्रयोग करके तुरंते विशेषज्ञ कृषि निर्देशन पाबु",
    features: [
      { icon: "🎤", title: "आवाज इनपुट", desc: "अपन भाषा में बोलु" },
      { icon: "🤖", title: "AI विश्लेषण", desc: "तुरंत विशेषज्ञ सुझाव" },
      { icon: "🌾", title: "स्थानीय विशेषज्ञता", desc: "बिहार क खेती के लिए सलाह" },
    ],
  },
  bho: {
    title: "अपने भाषा में खेती की सलाह",
    subtitle: "कृत्रिम बुद्धिमत्ता के इस्तेमाल से तुरंत विशेषज्ञ कृषि निर्देशन पाव",
    features: [
      { icon: "🎤", title: "आवाज इनपुट", desc: "अपने भाषा में बोलव" },
      { icon: "🤖", title: "AI विश्लेषण", desc: "तुरंत विशेषज्ञ सलाह" },
      { icon: "🌾", title: "स्थानीय विशेषज्ञता", desc: "बिहार के खेती के लिए सलाह" },
    ],
  },
}

export function Hero() {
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

  const content = heroContent[language]

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Parallax background layers */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl parallax-slow" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl parallax-float" />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center fade-up">
          {/* Left content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
              {content.title}
            </h2>
            <p className="text-lg text-muted-foreground mb-10">{content.subtitle}</p>

            {/* Features grid */}
            <div className="grid gap-4 mb-8">
              {content.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 p-4 rounded-lg bg-card border border-primary/10 hover:border-primary/30 transition-colors"
                >
                  <div className="text-3xl flex-shrink-0">{feature.icon}</div>
                  <div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-900">
              <strong>⚠️ Disclaimer:</strong> This advice is for informational purposes only. Always consult with your
              local agricultural expert for final decisions.
            </div>
          </div>

          {/* Right content - Animated illustration */}
          <div className="relative h-96 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-2xl" />
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Wheat stalks */}
              <svg
                className="absolute w-32 h-32 top-0 left-10 parallax-float opacity-60"
                viewBox="0 0 100 120"
                fill="none"
              >
                <path d="M50 0 Q45 30 50 60 Q55 30 50 0" fill="#daa520" opacity="0.8" />
                <ellipse cx="45" cy="20" rx="6" ry="4" fill="#daa520" />
                <ellipse cx="55" cy="25" rx="6" ry="4" fill="#daa520" />
                <ellipse cx="48" cy="40" rx="6" ry="4" fill="#daa520" />
                <ellipse cx="52" cy="45" rx="6" ry="4" fill="#daa520" />
              </svg>

              {/* Main farmer icon with parallax */}
              <div className="parallax-float">
                <svg className="w-64 h-64" viewBox="0 0 200 200" fill="none">
                  {/* Circle frame */}
                  <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="2" className="text-primary" />

                  {/* Smiley face */}
                  <circle
                    cx="100"
                    cy="100"
                    r="45"
                    fill="white"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-primary"
                  />
                  <circle cx="85" cy="90" r="5" fill="currentColor" className="text-foreground" />
                  <circle cx="115" cy="90" r="5" fill="currentColor" className="text-foreground" />
                  <path
                    d="M80 115 Q100 125 120 115"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-primary"
                    fill="none"
                    strokeLinecap="round"
                  />

                  {/* Connection dots */}
                  <circle cx="50" cy="100" r="6" fill="currentColor" className="text-accent" />
                  <circle cx="150" cy="100" r="6" fill="currentColor" className="text-accent" />
                  <circle cx="100" cy="160" r="6" fill="currentColor" className="text-secondary" />
                  <circle cx="70" cy="145" r="5" fill="currentColor" className="text-accent opacity-70" />
                  <circle cx="130" cy="145" r="5" fill="currentColor" className="text-accent opacity-70" />
                </svg>
              </div>

              {/* Decorative corner elements */}
              <div className="absolute bottom-10 right-10 w-20 h-20 border-2 border-primary/20 rounded-full parallax-slow" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
