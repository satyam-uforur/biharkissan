interface LanguageBadgeProps {
  language: string
}

export function LanguageBadge({ language }: LanguageBadgeProps) {
  const getLanguageColor = (lang: string) => {
    if (lang.includes("मैथिली") || lang === "Maithili") return "bg-blue-100 text-blue-900 border-blue-300"
    if (lang.includes("भोजपुरी") || lang === "Bhojpuri") return "bg-orange-100 text-orange-900 border-orange-300"
    return "bg-green-100 text-green-900 border-green-300"
  }

  return (
    <div className="mb-8 flex justify-center">
      <div className={`px-6 py-3 rounded-full border-2 font-semibold text-lg ${getLanguageColor(language)}`}>
        🌍 {language} में पहचाना गया
      </div>
    </div>
  )
}
