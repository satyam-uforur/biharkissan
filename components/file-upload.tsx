"use client"

import type React from "react"

import { useRef, useState } from "react"

interface FileUploadProps {
  onFileSelected: (file: File) => void
}

export function FileUpload({ onFileSelected }: FileUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [dragActive, setDragActive] = useState(false)
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null)

  const handleFile = (file: File) => {
    if (file.type.startsWith("audio/")) {
      setSelectedFileName(file.name)
      onFileSelected(file)
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const files = e.dataTransfer.files
    if (files && files[0]) {
      handleFile(files[0])
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files && files[0]) {
      handleFile(files[0])
    }
  }

  return (
    <div className="bg-white rounded-2xl border-2 border-dashed border-primary/30 p-8 hover:border-primary/60 transition">
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`text-center cursor-pointer transition ${dragActive ? "bg-primary/5" : ""}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          onChange={handleChange}
          className="hidden"
          aria-label="Audio file upload"
        />

        <svg className="w-16 h-16 mx-auto mb-4 text-primary/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"
          />
        </svg>

        <h3 className="text-xl font-semibold text-foreground mb-2">Audio file यहाँ छोड़ें</h3>
        <p className="text-muted-foreground mb-4">या</p>

        <button
          onClick={() => fileInputRef.current?.click()}
          className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition inline-block"
        >
          फ़ाइल चुनें (Select Audio)
        </button>

        {selectedFileName && (
          <div className="mt-4 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">चयनित: {selectedFileName}</p>
            <p className="mt-1">समर्थित: MP3, WAV, M4A, WebM</p>
          </div>
        )}
      </div>
    </div>
  )
}
