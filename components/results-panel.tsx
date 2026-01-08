"use client"

import { useState } from "react"
import { LanguageBadge } from "./language-badge"
import { ResultCard } from "./result-card"

interface ResultsPanelProps {
  result: {
    language: string
    transcriptions: {
      language: string
      dialect_text: string
      hindi_text: string
      english_text: string
    }
    expert_report: string
  }
  onReset: () => void
}

export function ResultsPanel({ result, onReset }: ResultsPanelProps) {
  const [expandedEnglish, setExpandedEnglish] = useState(false)

  const languageMap: Record<string, string> = {
    Maithili: "मैथिली",
    Bhojpuri: "भोजपुरी",
    Hindi: "हिंदी",
  }

  const displayLanguage = languageMap[result.language] || result.language

  const renderMarkdown = (text: string) => {
    // Simple markdown rendering for common patterns
    const html = text
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
      .replace(/### (.*?)\n/g, '<h4 class="font-semibold mt-4 mb-2">$1</h4>')
      .replace(/## (.*?)\n/g, '<h3 class="font-bold text-lg mt-6 mb-3">$1</h3>')
      .replace(/- (.*?)\n/g, '<li class="ml-4 mb-1">$1</li>')
      .replace(/(\d+\.) (.*?)\n/g, '<li class="ml-4 mb-1">$2</li>')
      .replace(/\n\n/g, "</p><p>")

    return html
  }

  return (
    <section className="py-12 max-w-4xl mx-auto animate-slide-up">
      <h2 className="text-3xl font-bold text-foreground mb-8 text-center">विश्लेषण परिणाम</h2>

      {/* Language Badge */}
      <LanguageBadge language={displayLanguage} />

      {/* Dialect Text */}
      <ResultCard
        title="मूल बोली (देवनागरी में)"
        subtitle="किसान ने जो बोला"
        content={result.transcriptions.dialect_text}
        icon="🗣️"
      />

      {/* Hindi Meaning */}
      <ResultCard
        title="हिंदी में अर्थ / समझ"
        subtitle="किसान जो बोले, उसका सरल हिंदी सार"
        content={result.transcriptions.hindi_text}
        icon="📝"
      />

      {/* English Technical Summary - Collapsible */}
      <div className="bg-white rounded-2xl p-8 border border-border mb-6 hover:border-border/80 transition">
        <button
          onClick={() => setExpandedEnglish(!expandedEnglish)}
          className="w-full flex items-center justify-between gap-3 group"
        >
          <div className="flex items-start gap-4 text-left flex-1">
            <span className="text-3xl">🌐</span>
            <div>
              <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition">
                Technical Summary (English)
              </h3>
              <p className="text-sm text-muted-foreground">Advanced users के लिए</p>
            </div>
          </div>
          <svg
            className={`w-6 h-6 text-muted-foreground transition transform ${expandedEnglish ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>

        {expandedEnglish && (
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-foreground/80 leading-relaxed whitespace-pre-wrap">
              {result.transcriptions.english_text}
            </p>
          </div>
        )}
      </div>

      {/* Expert Advice */}
      <div className="bg-gradient-to-r from-accent/10 to-secondary/10 rounded-2xl p-8 border-2 border-accent/30 mb-8">
        <h3 className="text-2xl font-bold text-foreground mb-2 flex items-center gap-3">
          <span>👨‍🌾</span>
          विशेषज्ञ कृषि सलाह
        </h3>
        <p className="text-sm text-muted-foreground mb-6">विशेषज्ञ कृषि सलाह</p>

        <div
          className="prose prose-sm max-w-none text-foreground/80"
          dangerouslySetInnerHTML={{
            __html: renderMarkdown(result.expert_report),
          }}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-center flex-wrap">
        <button
          onClick={onReset}
          className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition"
        >
          नई सलाह लें
        </button>
        <button
          onClick={() => window.print()}
          className="px-8 py-3 border border-border text-foreground rounded-lg font-semibold hover:bg-muted transition"
        >
          प्रिंट करें / Save
        </button>
      </div>
    </section>
  )
}
