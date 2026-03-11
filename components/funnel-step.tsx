"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

interface FunnelStepProps {
  onComplete: () => void
}

export function FunnelStep({ onComplete }: FunnelStepProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      onComplete()
      setIsSubmitting(false)
    }, 400)
  }

  const badges = [
    "Sem programação",
    "Sem mensalidade",
    "Código 100% seu",
  ]

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-balance leading-tight tracking-tight">
            Tenha seu próprio SaaS de WhatsApp em 24 horas
          </h1>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            Empreendedores estão faturando de R$5.000 a R$20.000/mês revendendo um sistema completo de WhatsApp com a própria marca — sem programar uma linha de código.
          </p>

          <div className="mb-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://xnfmuxuvnkhwoymxgmbw.supabase.co/storage/v1/object/public/imagem/Design%20sem%20nome%20(53).png"
              alt="Prévia do SaaS de WhatsApp com faturamento recorrente"
              className="w-full max-w-xl mx-auto rounded-2xl object-cover"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {badges.map((label) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[var(--funil-yellow)]/50 text-gray-800 text-sm font-medium"
              >
                <Check className="h-4 w-4 text-[var(--funil-yellow-dark)] flex-shrink-0" />
                {label}
              </span>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full max-w-sm mx-auto py-6 text-lg font-semibold rounded-xl bg-[var(--funil-yellow)] hover:bg-[var(--funil-yellow-dark)] text-gray-900 shadow-lg border-0"
            >
              {isSubmitting ? "..." : "QUERO CONHECER"}
            </Button>
            <p className="text-sm text-gray-500">Leva menos de 1 minuto</p>
          </form>
        </div>
      </div>
    </div>
  )
}
