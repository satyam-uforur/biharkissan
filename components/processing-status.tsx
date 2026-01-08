"use client"

const steps = [
  { key: "upload", label: "Audio upload हो रहा है..." },
  { key: "transcription", label: "Transcription और भाषा पहचान..." },
  { key: "advice", label: "कृषि विशेषज्ञ सलाह तैयार हो रही है..." },
]

interface ProcessingStatusProps {
  status: "processing" | "done" | "error"
  error?: string | null
}

export function ProcessingStatus({ status, error }: ProcessingStatusProps) {
  if (status === "error" && error) {
    return (
      <section className="py-12 max-w-2xl mx-auto animate-slide-up">
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8">
          <div className="flex gap-4">
            <div className="text-red-600 text-2xl flex-shrink-0">⚠️</div>
            <div>
              <h3 className="text-lg font-semibold text-red-900 mb-2">त्रुटि</h3>
              <p className="text-red-800">{error}</p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 max-w-2xl mx-auto animate-slide-up">
      <div className="bg-white rounded-2xl p-8 border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-6 text-center">विश्लेषण प्रगति</h3>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={step.key} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
                    status === "done" || index < steps.length - 1
                      ? "bg-primary text-primary-foreground"
                      : "bg-primary/20 text-primary"
                  }`}
                >
                  {status === "done" || index < steps.length - 1 ? "✓" : index + 1}
                </div>
                {index < steps.length - 1 && <div className="w-1 h-8 bg-border mt-2"></div>}
              </div>
              <div className="flex-1 pt-1">
                <p
                  className={`font-medium ${
                    status === "done" || index < steps.length - 1 ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {step.label}
                </p>
                {index === steps.length - 1 && status === "processing" && (
                  <div className="flex gap-1 mt-2">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse-slow"></span>
                    <span
                      className="w-2 h-2 rounded-full bg-primary animate-pulse-slow"
                      style={{ animationDelay: "0.2s" }}
                    ></span>
                    <span
                      className="w-2 h-2 rounded-full bg-primary animate-pulse-slow"
                      style={{ animationDelay: "0.4s" }}
                    ></span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {status === "done" && (
          <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg text-center text-green-900 font-medium">
            विश्लेषण पूरा हुआ ✅
          </div>
        )}
      </div>
    </section>
  )
}
