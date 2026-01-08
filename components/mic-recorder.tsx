"use client"

import { useEffect, useRef, useState } from "react"

interface MicRecorderProps {
  onRecordingComplete: (file: File) => void
}

export function MicRecorder({ onRecordingComplete }: MicRecorderProps) {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1)
      }, 1000)
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [isRecording])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data)
      }

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" })
        const audioFile = new File([audioBlob], `recording-${Date.now()}.webm`, {
          type: "audio/webm",
        })
        onRecordingComplete(audioFile)

        // Stop all tracks
        stream.getTracks().forEach((track) => track.stop())
      }

      mediaRecorder.start()
      setIsRecording(true)
      setRecordingTime(0)
    } catch (error) {
      alert("माइक्रोफ़ोन एक्सेस के लिए अनुमति दें / Allow microphone access")
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="bg-white rounded-2xl border-2 border-secondary/30 p-8">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <div
            className={`w-20 h-20 rounded-full flex items-center justify-center transition ${
              isRecording ? "bg-red-100 animate-pulse-slow" : "bg-secondary/10"
            }`}
          >
            <svg
              className={`w-10 h-10 ${isRecording ? "text-red-600" : "text-secondary"}`}
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
              <path d="M17 16.91c-1.48 1.46-3.51 2.36-5.77 2.36-2.26 0-4.29-.9-5.77-2.36l-1.1 1.1c1.86 1.86 4.41 3 7.07 3s5.21-1.14 7.07-3l-1.1-1.1zM20 9h-1.7c0 .74-.16 1.43-.43 2.05l1.23 1.23c.56-1.31.9-2.75.9-4.28zm-4.02.17c0-.06.02-.11.02-.17V5c0-.66-.27-1.26-.71-1.71-.44-.44-1.05-.71-1.71-.71-.66 0-1.26.27-1.71.71-.44.44-.71 1.05-.71 1.71v3c0 .06.02.11.02.17.2.76.76 1.38 1.54 1.72.37.16.78.25 1.21.25.43 0 .84-.09 1.21-.25.78-.34 1.34-.96 1.54-1.72z" />
            </svg>
          </div>
        </div>

        <h3 className="text-xl font-semibold text-foreground mb-2">🎙️ बोलना शुरू करें</h3>

        <p className="text-muted-foreground mb-6">
          {isRecording ? `रिकॉर्डिंग चल रही है... ${formatTime(recordingTime)}` : "अपनी समस्या के बारे में बताएँ"}
        </p>

        <button
          onClick={isRecording ? stopRecording : startRecording}
          className={`px-8 py-4 rounded-lg font-semibold transition text-lg ${
            isRecording ? "bg-red-500 text-white hover:bg-red-600" : "bg-secondary text-white hover:bg-secondary/90"
          }`}
        >
          {isRecording ? "⏹️ रिकॉर्डिंग रोकें" : "▶️ शुरू करें"}
        </button>

        <p className="text-xs text-muted-foreground mt-4">MP3, WAV, M4A, WebM समर्थित</p>
      </div>
    </div>
  )
}
