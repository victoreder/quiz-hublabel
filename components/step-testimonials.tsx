"use client"

import { Button } from "@/components/ui/button"
import { VturbPlayer } from "@/components/vturb-player"

const TESTIMONIALS = [
  {
    name: "Lucas Vasconcelos",
    quote: "Levei 24 horas para deixar tudo rodando e já fiz minhas 3 primeiras vendas",
    tag: "Recuperou investimento em 3 dias",
    playerId: "vid-68e72f9753c010a017c6f69d",
    scriptUrl:
      "https://scripts.converteai.net/a49a1266-77d4-410a-89d9-962cb8db23a5/players/68e72f9753c010a017c6f69d/v4/player.js",
  },
  {
    name: "Victor Lima",
    quote: "Dentro de 3 horas instalei e personalizei tudo, em 4 dias já consegui 5 clientes",
    tag: "5 clientes em 4 dias",
    playerId: "vid-68e72fb37128fd288850ad1d",
    scriptUrl:
      "https://scripts.converteai.net/a49a1266-77d4-410a-89d9-962cb8db23a5/players/68e72fb37128fd288850ad1d/v4/player.js",
  },
  {
    name: "Pedro Costa",
    quote: "Já tenho 15 clientes pagando 49,90 por mês, uma renda sem fazer nada",
    tag: "R$748/mês recorrente",
    playerId: "vid-68e72f9e404377ee9e67765f",
    scriptUrl:
      "https://scripts.converteai.net/a49a1266-77d4-410a-89d9-962cb8db23a5/players/68e72f9e404377ee9e67765f/v4/player.js",
  },
]

interface StepTestimonialsProps {
  onContinue: () => void
}

export function StepTestimonials({ onContinue }: StepTestimonialsProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-10">
            Veja quem já está lucrando
          </h2>

          <div className="space-y-8 mb-10">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="p-5 rounded-xl bg-white border border-gray-200 shadow-sm text-left"
              >
                <VturbPlayer
                  playerId={t.playerId}
                  scriptUrl={t.scriptUrl}
                  className="mb-4 w-full max-w-[400px] mx-auto"
                />
                <p className="text-gray-800 font-medium mb-2">&ldquo;{t.quote}&rdquo;</p>
                <p className="font-semibold text-gray-900">{t.name}</p>
                <span className="inline-block mt-2 px-3 py-1 rounded-full bg-[var(--funil-yellow-light)] text-gray-800 text-sm font-medium">
                  {t.tag}
                </span>
              </div>
            ))}
          </div>

          <Button
            onClick={onContinue}
            className="w-full max-w-sm mx-auto py-6 text-lg font-semibold rounded-xl bg-[var(--funil-yellow)] hover:bg-[var(--funil-yellow-dark)] text-gray-900 border-0"
          >
            QUERO SER O PRÓXIMO
          </Button>
        </div>
      </div>
    </div>
  )
}
