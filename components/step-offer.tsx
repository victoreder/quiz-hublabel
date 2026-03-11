"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, X, AlertTriangle, Ban, Rocket } from "lucide-react"

const OUTROS_DRAWBACKS = [
  "Você fica na mão de um servidor externo (se cair, você cai)",
  "Fica mais caro de acordo com a quantidade de conexões",
]

const OUTROS_PLANOS = [
  { label: "PLANO 25 CONEXÕES", value: "R$ 10.800 / ano" },
  { label: "PLANO 50 CONEXÕES", value: "R$ 13.200 / ano" },
  { label: "PLANO 100 CONEXÕES", value: "R$ 18.000 / ano" },
]

const HUB_BENEFITS = [
  "Sistema estável com atualizações frequentes",
  "Painel de administração para gestão e revenda",
  "Integração com sistema de pagamento",
  "Suporte VIP",
]

const ITENS_DO_SISTEMA = [
  "Código-fonte 100% seu e vitalício",
  "Instalação completa feita por nós",
  "Personalizado com sua marca",
  "IA, CRM, Disparos, Multi-atendimento",
  "Painel admin para gerenciar clientes",
  "Integração com gateways de pagamento",
  "Suporte VIP no WhatsApp",
  "12 meses de atualização",
  "12 meses de suporte",
]

interface StepOfferProps {
  onContinue: () => void
}

export function StepOffer({ onContinue }: StepOfferProps) {
  const [attentionClosed, setAttentionClosed] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 max-w-3xl mx-auto leading-tight">
              O único software completo de whatsapp que você será dono com um pagamento único, sem mensalidade, royalties e sem limite de clientes.
            </h2>
          </div>

          {!attentionClosed && (
            <div className="relative rounded-2xl bg-red-600 text-white p-4 md:p-5 mb-10 shadow-lg border-2 border-white ring-2 ring-teal-500/30">
              <button
                type="button"
                onClick={() => setAttentionClosed(true)}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-red-500 transition-colors"
                aria-label="Fechar"
              >
                <X className="h-6 w-6" />
              </button>
              <div className="pl-10 md:pl-12 pr-8">
                <p className="flex items-center gap-2 font-bold text-lg md:text-xl mb-1">
                  <AlertTriangle className="h-5 w-5 flex-shrink-0" aria-hidden />
                  ATENÇÃO!
                </p>
                <p className="text-white/95 text-sm md:text-base">
                  Nossa equipe tem disponibilidade de apenas 2 instalações por dia, seja rápido.
                </p>
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-gray-200 bg-gray-50/80 p-6 md:p-8 mb-10">
            <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">
              O que você recebe
            </h3>
            <ul className="space-y-3">
              {ITENS_DO_SISTEMA.map((item) => {
                const isHighlight =
                  item === "12 meses de atualização" || item === "12 meses de suporte"
                return (
                  <li key={item} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-[var(--funil-yellow-dark)] flex-shrink-0" />
                    <span
                      className={
                        isHighlight
                          ? "font-semibold text-green-800 bg-green-100 rounded-lg px-2 py-1.5 inline-block"
                          : "text-gray-800"
                      }
                    >
                      {item}
                    </span>
                  </li>
                )
              })}
            </ul>

            <div className="mt-6 rounded-2xl bg-[#FEFDF9] p-4 md:p-5 border border-teal-200/60 shadow-[0_0_0_1px_rgba(0,171,169,0.15)] ring-1 ring-teal-400/20">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                  <Rocket className="h-6 w-6 text-[#B8860B]" />
                </span>
                <div>
                  <p className="font-bold text-gray-900 uppercase tracking-wide text-sm md:text-base">
                    Call de Aceleração
                  </p>
                  <p className="text-sm md:text-base text-[#8B4513] mt-0.5">
                    Call individual pra guiar você e acelerar seu crescimento com o Whitelabel
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white shadow-md overflow-hidden mb-10">
            <div className="flex flex-col md:grid md:grid-cols-[1fr_auto_1fr] md:divide-x divide-gray-200">
              {/* Outros sistemas */}
              <div className="p-6 md:p-8 border-b md:border-b-0 border-gray-200">
                <div className="flex items-center gap-2 mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-600">
                    <Ban className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-bold text-gray-700">
                    OUTROS SISTEMAS (ALUGUEL)
                  </h3>
                </div>
                <ul className="space-y-3 mb-6">
                  {OUTROS_DRAWBACKS.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-gray-700 text-sm">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 mt-0.5">
                        <X className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="space-y-2">
                  {OUTROS_PLANOS.map((plan) => (
                    <p key={plan.label} className="text-sm text-gray-700">
                      <span className="font-medium">{plan.label}: </span>
                      <span className="font-semibold text-red-600">{plan.value}</span>
                    </p>
                  ))}
                </div>
              </div>

              {/* VS entre os blocos */}
              <div className="flex justify-center py-3 md:py-0 md:items-center md:px-3 bg-gray-50 md:bg-white">
                <span className="inline-flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full bg-gray-200 text-gray-600 font-bold text-sm shadow">
                  VS
                </span>
              </div>

              {/* Hub Label */}
              <div className="relative p-6 md:p-8 bg-green-50/50">
                <span className="absolute top-0 right-0 bg-green-600 text-white text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-bl-lg">
                  Recomendado
                </span>
                <div className="flex items-center gap-2 mb-4 pr-28">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <Check className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-bold text-green-800">
                    HUB LABEL (VOCÊ DONO)
                  </h3>
                </div>
                <ul className="space-y-3 mb-6">
                  {HUB_BENEFITS.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-gray-800 text-sm">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600 mt-0.5">
                        <Check className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-green-200 pt-4">
                  <p className="text-green-800 font-semibold text-sm mb-1">
                    PLANO ÚNICO, SEM LIMITES:
                  </p>
                  <p className="text-xl font-bold text-gray-900">TAXA ÚNICA de R$ 1.497</p>
                  <p className="text-sm text-gray-500">(Diga adeus às mensalidades)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button
              onClick={onContinue}
              className="w-full max-w-sm mx-auto py-6 text-lg font-semibold rounded-xl bg-[var(--funil-yellow)] hover:bg-[var(--funil-yellow-dark)] text-gray-900 border-0"
            >
              QUERO O MEU SAAS
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
