"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const ITEMS = [
  "Já vem pronto com IA, CRM, disparos e multi-atendimento",
  "É instalado e personalizado com sua marca em 24 horas",
  "Integra com os maiores gateways de pagamento do mercado",
  "Cobra seus clientes automaticamente todo mês",
  "Você não paga mensalidade, não paga royalties e é dono do código",
]

interface StepCommitmentFilterProps {
  onContinue: () => void
}

export function StepCommitmentFilter({ onContinue }: StepCommitmentFilterProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-10">
            Te interessa ter acesso a um SaaS de WhatsApp completo que:
          </h2>

          <ul className="mb-10 text-left">
            {ITEMS.map((item, i) => (
              <li
                key={item}
                className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-0"
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--funil-yellow)] text-gray-900 text-sm font-bold"
                  aria-hidden
                >
                  {i + 1}
                </span>
                <span className="text-gray-800 text-lg font-medium leading-snug">
                  {item}
                </span>
                <Check className="h-5 w-5 shrink-0 text-[var(--funil-yellow)] ml-auto" aria-hidden />
              </li>
            ))}
          </ul>

          <p className="text-gray-600 mb-8 text-sm">
            Clique no botão apenas se isso, de fato, faz sentido pra você
          </p>

          <Button
            onClick={onContinue}
            className="w-full max-w-sm mx-auto py-6 text-lg font-semibold rounded-xl bg-[var(--funil-yellow)] hover:bg-[var(--funil-yellow-dark)] text-gray-900 border-0"
          >
            ME INTERESSA DEMAIS
          </Button>
        </div>
      </div>
    </div>
  )
}
