"use client"

import { useEffect, useState } from "react"

const LOADING_TEXTS = [
  "Captando cor",
  "Transformando em código",
  "Alterando nome",
  "Ajustando cores",
  "Publicando...",
]

interface FunnelLoadingBarProps {
  onComplete: () => void
  durationMs?: number
}

export function FunnelLoadingBar({ onComplete, durationMs = 4000 }: FunnelLoadingBarProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const totalSteps = 100
    const stepDuration = durationMs / totalSteps

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 1
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 300)
          return 100
        }
        return next
      })
    }, stepDuration)

    return () => clearInterval(interval)
  }, [durationMs, onComplete])

  const currentIndex = Math.min(
    LOADING_TEXTS.length - 1,
    Math.floor((progress / 100) * LOADING_TEXTS.length),
  )
  const prevIndex = currentIndex > 0 ? currentIndex - 1 : null

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="h-16 overflow-hidden flex flex-col items-center justify-center relative">
          {prevIndex !== null && (
            <p className="text-xs text-gray-400 mb-1 translate-y-0 transition-all duration-300">
              {LOADING_TEXTS[prevIndex]}
            </p>
          )}
          <p className="text-2xl font-semibold text-gray-900 transition-all duration-300">
            {LOADING_TEXTS[currentIndex]}
          </p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="relative h-10 w-24 overflow-hidden rounded-full border border-gray-200 bg-gray-50">
            <div
              className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-gray-900"
            >
              {Math.round(progress)}%
            </div>
            <div
              className="absolute inset-0 bg-gradient-to-r from-[var(--funil-yellow)] via-amber-300 to-[var(--funil-yellow)] opacity-30 animate-[pulse_1.2s_ease-in-out_infinite]"
              style={{ transform: `translateX(${progress - 100}%)` }}
            />
          </div>
          <p className="text-xs text-gray-400">
            Gerando seu preview em tempo real
          </p>
        </div>
      </div>
    </div>
  )
}
