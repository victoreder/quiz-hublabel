"use client"

import { useState } from "react"
import {
  Flame,
  HelpCircle,
  TrendingUp,
  DollarSign,
  Monitor,
  Lightbulb,
  Smartphone,
  RefreshCw,
  Rocket,
  BarChart3,
  Wallet,
  Puzzle,
  Frown,
  Zap,
  CheckCircle,
  Search,
} from "lucide-react"
import { Header } from "@/components/header"
import { FunnelStep } from "@/components/funnel-step"
import { QuizStep } from "@/components/quiz-step"
import type { QuizOption } from "@/components/quiz-step"
import { StepRevenueSim } from "@/components/step-revenue-sim"
import { StepCommitmentFilter } from "@/components/step-commitment-filter"
import { StepVideo } from "@/components/step-video"
import { StepTestimonials } from "@/components/step-testimonials"
import { StepAuthority } from "@/components/step-authority"
import { StepCustomization } from "@/components/step-customization"
import { FunnelLoadingBar } from "@/components/funnel-loading-bar"
import { StepPreview } from "@/components/step-preview"
import { StepOffer } from "@/components/step-offer"
import { StepWhatsApp } from "@/components/step-whatsapp"

const QUIZ_STEPS: Array<{
  question: string
  subheadline?: string
  options: QuizOption[]
}> = [
  {
    question: "Você gostaria de ter uma renda recorrente todo mês, em vez de depender de vendas pontuais?",
    subheadline: "Pense em clientes que pagam todo mês automaticamente.",
    options: [
      { icon: Flame, label: "Sim, é o que mais quero" },
      { icon: HelpCircle, label: "Sim, mas nunca encontrei como" },
      { icon: TrendingUp, label: "Já tenho, mas quero diversificar" },
    ],
  },
  {
    question: "Você já pensou em ter seu próprio software pra vender?",
    subheadline: "Um sistema com sua marca, seus clientes, seus lucros.",
    options: [
      { icon: DollarSign, label: "Sim, mas achei que era muito caro" },
      { icon: Monitor, label: "Sim, mas não sei programar" },
      { icon: Lightbulb, label: "Nunca pensei nisso, mas me interessou" },
    ],
  },
  {
    question: "Qual dessas frases mais se parece com a sua situação atual?",
    options: [
      { icon: Smartphone, label: "Trabalho com marketing/tráfego e quero diversificar" },
      { icon: RefreshCw, label: "Já revendo alguma ferramenta mas pago mensalidade" },
      { icon: Rocket, label: "Quero começar meu primeiro negócio digital" },
      { icon: BarChart3, label: "Já empreendo e quero adicionar mais um produto" },
    ],
  },
  {
    question: "O que mais te impede de ter seu próprio SaaS hoje?",
    options: [
      { icon: Wallet, label: "Investimento alto pra desenvolver do zero" },
      { icon: Puzzle, label: "Não tenho conhecimento técnico" },
      { icon: Frown, label: "Medo de investir e não dar retorno" },
      { icon: HelpCircle, label: "Não sabia que existia um caminho mais fácil" },
    ],
  },
  {
    question: "Se existisse uma forma de ter seu SaaS pronto em 24 horas, sem programar nada, você começaria?",
    options: [
      { icon: Zap, label: "Com certeza, começaria agora mesmo" },
      { icon: CheckCircle, label: "Sim, se o investimento fizesse sentido" },
      { icon: Search, label: "Talvez, quero entender melhor" },
    ],
  },
]

export default function Home() {
  const [currentStep, setCurrentStep] = useState(1)
  const [showLoadingBar, setShowLoadingBar] = useState(false)
  const [saasName, setSaasName] = useState("")
  const [saasColor, setSaasColor] = useState("#FED02B")

  const goNext = () => setCurrentStep((s) => s + 1)

  const handleCustomizationPreview = (name: string, color: string) => {
    setSaasName(name)
    setSaasColor(color)
    setShowLoadingBar(true)
  }

  const handleLoadingComplete = () => {
    setShowLoadingBar(false)
    setCurrentStep(14)
  }

  if (showLoadingBar) {
    return <FunnelLoadingBar onComplete={handleLoadingComplete} durationMs={4000} />
  }

  return (
    <div className="min-h-screen bg-white">
      <Header currentStep={currentStep} />
      {currentStep === 1 && <FunnelStep onComplete={goNext} />}

      {currentStep >= 2 && currentStep <= 6 && (() => {
        const quiz = QUIZ_STEPS[currentStep - 2]
        return (
          <QuizStep
            question={quiz.question}
            subheadline={quiz.subheadline}
            options={quiz.options}
            onAnswer={() => goNext()}
          />
        )
      })()}

      {currentStep === 7 && <StepCommitmentFilter onContinue={goNext} />}
      {currentStep === 8 && <StepRevenueSim onContinue={goNext} />}
      {currentStep === 9 && <StepVideo onContinue={goNext} />}
      {currentStep === 10 && <StepAuthority onContinue={goNext} />}
      {currentStep === 11 && <StepTestimonials onContinue={goNext} />}
      {currentStep === 12 && <StepCustomization onPreview={handleCustomizationPreview} />}
      {currentStep === 14 && (
        <StepPreview
          saasName={saasName}
          saasColor={saasColor}
          onContinue={goNext}
        />
      )}
      {currentStep === 15 && <StepOffer onContinue={goNext} />}
      {currentStep >= 16 && <StepWhatsApp saasName={saasName || "seu SaaS"} />}
    </div>
  )
}
