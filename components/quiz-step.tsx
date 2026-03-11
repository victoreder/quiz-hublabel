"use client"

import type { LucideIcon } from "lucide-react"

export interface QuizOption {
  icon: LucideIcon
  label: string
}

interface QuizStepProps {
  question: string
  subheadline?: string
  options: QuizOption[]
  onAnswer: (option: QuizOption) => void
}

export function QuizStep({ question, subheadline, options, onAnswer }: QuizStepProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-center">
      <div className="max-w-2xl mx-auto px-4 py-12 w-full">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 text-balance">{question}</h2>
          {subheadline && (
            <p className="text-gray-600 text-base md:text-lg">{subheadline}</p>
          )}
        </div>

        <div className="space-y-3">
          {options.map((option, index) => (
            <button
              key={index}
              type="button"
              onClick={() => onAnswer(option)}
              className="w-full p-4 text-left flex items-center gap-3 bg-white border-2 border-gray-200 rounded-xl hover:border-[var(--funil-yellow)] hover:bg-amber-50/30 transition-all duration-200 text-gray-800 font-medium shadow-sm"
            >
              <option.icon className="h-5 w-5 flex-shrink-0 text-[var(--funil-yellow)]" />
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
