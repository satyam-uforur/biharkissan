"use client"

import { useState } from "react"
import { FileUpload } from "./file-upload"
import { MicRecorder } from "./mic-recorder"
import { ProcessingStatus } from "./processing-status"
import { ResultsPanel } from "./results-panel"

interface BackendResponse {
  language: string
  transcriptions: {
    language: string
    dialect_text: string
    hindi_text: string
    english_text: string
  }
  expert_report: string
}

export function InputPanel() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [status, setStatus] = useState<"idle" | "processing" | "done" | "error">("idle")
  const [result, setResult] = useState<BackendResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const submitAudio = async (file: File) => {
    const formData = new FormData()
    formData.append("file", file)

    setStatus("processing")
    setError(null)
    setSelectedFile(file)

    try {
      const res = await fetch("https://thesatyam12-agriai.hf.space/process_audio", {
        method: "POST",
        body: formData,
      })

      if (!res.ok) {
        const errorText = await res.text()
        throw new Error(`Error ${res.status}: ${errorText}`)
      }

      const data = await res.json()
      setResult(data)
      setStatus("done")
    } catch (err) {
      setStatus("error")
      const errorMsg = err instanceof Error ? err.message : "Unknown error"

      // User-friendly Hindi error messages
      if (errorMsg.includes("503")) {
        setError("Gemini मॉडल अभी व्यस्त है। कृपया थोड़ी देर बाद फिर प्रयास करें।")
      } else if (errorMsg.includes("401")) {
        setError("सर्वर कॉन्फ़िगरेशन में समस्या है, कृपया बाद में पुनः प्रयास करें।")
      } else {
        setError("क्षमा करें, कुछ गड़बड़ हो गई। कृपया दोबारा कोशिश करें।")
      }
    }
  }

  const resetForm = () => {
    setSelectedFile(null)
    setStatus("idle")
    setResult(null)
    setError(null)
  }

  if (status === "processing" || status === "done" || status === "error") {
    return (
      <>
        <ProcessingStatus status={status} error={error} />
        {status === "done" && result && <ResultsPanel result={result} onReset={resetForm} />}
        {status === "error" && (
          <div className="mt-8 text-center">
            <button
              onClick={resetForm}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition"
            >
              फिर से प्रयास करें
            </button>
          </div>
        )}
      </>
    )
  }

  return (
    <section className="py-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-foreground mb-8 text-center">ऑडियो अपलोड करें</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <FileUpload onFileSelected={submitAudio} />
          <MicRecorder onRecordingComplete={submitAudio} />
        </div>
      </div>
    </section>
  )
}
