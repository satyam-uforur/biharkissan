// "use client"

// import { useEffect, useRef, useState } from "react"

// interface MicRecorderProps {
//   onRecordingComplete: (file: File) => void
// }

// export function MicRecorder({ onRecordingComplete }: MicRecorderProps) {
//   const mediaRecorderRef = useRef<MediaRecorder | null>(null)
//   const audioChunksRef = useRef<Blob[]>([])
//   const [isRecording, setIsRecording] = useState(false)
//   const [recordingTime, setRecordingTime] = useState(0)
//   const timerRef = useRef<NodeJS.Timeout | null>(null)

//   useEffect(() => {
//     if (isRecording) {
//       timerRef.current = setInterval(() => {
//         setRecordingTime((prev) => prev + 1)
//       }, 1000)
//     } else {
//       if (timerRef.current) {
//         clearInterval(timerRef.current)
//       }
//     }

//     return () => {
//       if (timerRef.current) {
//         clearInterval(timerRef.current)
//       }
//     }
//   }, [isRecording])

//   const startRecording = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
//       const mediaRecorder = new MediaRecorder(stream)
//       mediaRecorderRef.current = mediaRecorder
//       audioChunksRef.current = []

//       mediaRecorder.ondataavailable = (event) => {
//         audioChunksRef.current.push(event.data)
//       }

//       mediaRecorder.onstop = () => {
//         const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" })
//         const audioFile = new File([audioBlob], `recording-${Date.now()}.webm`, {
//           type: "audio/webm",
//         })
//         onRecordingComplete(audioFile)

//         // Stop all tracks
//         stream.getTracks().forEach((track) => track.stop())
//       }

//       mediaRecorder.start()
//       setIsRecording(true)
//       setRecordingTime(0)
//     } catch (error) {
//       alert("माइक्रोफ़ोन एक्सेस के लिए अनुमति दें / Allow microphone access")
//     }
//   }

//   const stopRecording = () => {
//     if (mediaRecorderRef.current && isRecording) {
//       mediaRecorderRef.current.stop()
//       setIsRecording(false)
//     }
//   }

//   const formatTime = (seconds: number) => {
//     const mins = Math.floor(seconds / 60)
//     const secs = seconds % 60
//     return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
//   }

//   return (
//     <div className="bg-white rounded-2xl border-2 border-secondary/30 p-8">
//       <div className="text-center">
//         <div className="flex justify-center mb-6">
//           <div
//             className={`w-20 h-20 rounded-full flex items-center justify-center transition ${
//               isRecording ? "bg-red-100 animate-pulse-slow" : "bg-secondary/10"
//             }`}
//           >
//             <svg
//               className={`w-10 h-10 ${isRecording ? "text-red-600" : "text-secondary"}`}
//               fill="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
//               <path d="M17 16.91c-1.48 1.46-3.51 2.36-5.77 2.36-2.26 0-4.29-.9-5.77-2.36l-1.1 1.1c1.86 1.86 4.41 3 7.07 3s5.21-1.14 7.07-3l-1.1-1.1zM20 9h-1.7c0 .74-.16 1.43-.43 2.05l1.23 1.23c.56-1.31.9-2.75.9-4.28zm-4.02.17c0-.06.02-.11.02-.17V5c0-.66-.27-1.26-.71-1.71-.44-.44-1.05-.71-1.71-.71-.66 0-1.26.27-1.71.71-.44.44-.71 1.05-.71 1.71v3c0 .06.02.11.02.17.2.76.76 1.38 1.54 1.72.37.16.78.25 1.21.25.43 0 .84-.09 1.21-.25.78-.34 1.34-.96 1.54-1.72z" />
//             </svg>
//           </div>
//         </div>

//         <h3 className="text-xl font-semibold text-foreground mb-2">🎙️ बोलना शुरू करें</h3>

//         <p className="text-muted-foreground mb-6">
//           {isRecording ? `रिकॉर्डिंग चल रही है... ${formatTime(recordingTime)}` : "अपनी समस्या के बारे में बताएँ"}
//         </p>

//         <button
//           onClick={isRecording ? stopRecording : startRecording}
//           className={`px-8 py-4 rounded-lg font-semibold transition text-lg ${
//             isRecording ? "bg-red-500 text-white hover:bg-red-600" : "bg-secondary text-white hover:bg-secondary/90"
//           }`}
//         >
//           {isRecording ? "⏹️ रिकॉर्डिंग रोकें" : "▶️ शुरू करें"}
//         </button>

//         <p className="text-xs text-muted-foreground mt-4">MP3, WAV, M4A, WebM समर्थित</p>
//       </div>
//     </div>
//   )
// }
"use client"

import { useEffect, useRef, useState } from "react"

interface MicRecorderProps {
  onRecordingComplete: (file: File) => void
}

export function MicRecorder({ onRecordingComplete }: MicRecorderProps) {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const [isRecording, setIsRecording] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1)
      }, 1000)
    } else {
      if (timerRef.current) clearInterval(timerRef.current)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isRecording])

  // --- WAV ENCODING LOGIC (Universal Compatibility) ---
  const encodeWAV = (samples: Float32Array, sampleRate: number) => {
    const buffer = new ArrayBuffer(44 + samples.length * 2)
    const view = new DataView(buffer)

    const writeString = (view: DataView, offset: number, string: string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i))
      }
    }

    writeString(view, 0, "RIFF")
    view.setUint32(4, 36 + samples.length * 2, true)
    writeString(view, 8, "WAVE")
    writeString(view, 12, "fmt ")
    view.setUint32(16, 16, true)
    view.setUint16(20, 1, true)
    view.setUint16(22, 1, true)
    view.setUint32(24, sampleRate, true)
    view.setUint32(28, sampleRate * 2, true)
    view.setUint16(32, 2, true)
    view.setUint16(34, 16, true)
    writeString(view, 36, "data")
    view.setUint32(40, samples.length * 2, true)

    let offset = 44
    for (let i = 0; i < samples.length; i++) {
      const s = Math.max(-1, Math.min(1, samples[i]))
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true)
      offset += 2
    }
    return view
  }

  const convertToWav = async (blob: Blob): Promise<File> => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const arrayBuffer = await blob.arrayBuffer()
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer)
    
    // Flatten channels to mono
    const channelData = audioBuffer.getChannelData(0)
    const wavView = encodeWAV(channelData, audioBuffer.sampleRate)
    const wavBlob = new Blob([wavView], { type: "audio/wav" })
    
    return new File([wavBlob], `recording-${Date.now()}.wav`, { type: "audio/wav" })
  }
  // ----------------------------------------------------

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      // Record in whatever format the browser likes (WebM usually)
      const mediaRecorder = new MediaRecorder(stream)
      
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data)
      }

      mediaRecorder.onstop = async () => {
        setIsProcessing(true)
        const rawBlob = new Blob(audioChunksRef.current, { type: "audio/webm" })
        
        // Convert that raw WebM to clean WAV
        const wavFile = await convertToWav(rawBlob)
        
        onRecordingComplete(wavFile)
        setIsProcessing(false)
        stream.getTracks().forEach((track) => track.stop())
      }

      mediaRecorder.start()
      setIsRecording(true)
      setRecordingTime(0)
    } catch (error) {
      console.error("Mic Error:", error)
      alert("Please allow microphone access.")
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
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex flex-col items-center">
        {/* Animated Mic Button */}
        <button
          onClick={isRecording ? stopRecording : startRecording}
          disabled={isProcessing}
          className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ${
            isRecording 
              ? "bg-red-500 ring-4 ring-red-200 animate-pulse" 
              : "bg-green-600 hover:bg-green-700 ring-4 ring-green-100"
          } ${isProcessing ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {isProcessing ? (
             // Spinner
             <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isRecording ? (
                <rect x="6" y="6" width="12" height="12" fill="currentColor" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              )}
            </svg>
          )}
        </button>

        <div className="mt-4 text-center">
          <p className="text-lg font-bold text-gray-800">
            {isProcessing ? "Processing Audio..." : isRecording ? formatTime(recordingTime) : "Tap to Speak"}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            {isRecording ? "Listening..." : "We support Hindi, Maithili & Bhojpuri"}
          </p>
        </div>
      </div>
    </div>
  )
}
