"use client"

import { useEffect, useState } from "react"
import { MessageCircle, Check } from "lucide-react"

const WHATSAPP_BASE =
  "https://tintim.link/whatsapp/d1193b07-2756-4d71-bb5c-ab1c2f5360bd/d3d367b7-eba3-4f7b-b59f-d59bf6c12210"

interface StepWhatsAppProps {
  saasName: string
  whatsappNumber?: string
}

export function StepWhatsApp({ saasName }: StepWhatsAppProps) {
  const [link, setLink] = useState(WHATSAPP_BASE)

  useEffect(() => {
    if (typeof window === "undefined") return
    const search = window.location.search
    setLink(search ? `${WHATSAPP_BASE}${search}` : WHATSAPP_BASE)
  }, [])

  const badges = ["Resposta imediata", "Sem compromisso", "Garantia 7 dias"]

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Vamos colocar seu SAAS no ar
          </h2>
          <p className="text-gray-600 mb-10">
            Clique no botão abaixo e fale com nosso consultor no WhatsApp. Ele vai te passar os próximos passos para adquirir o Hub Label e colocar seu novo software no ar.
          </p>

          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full max-w-sm mx-auto py-6 text-lg font-semibold rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg mb-8"
          >
            <MessageCircle className="h-6 w-6" />
            Falar com consultor no WhatsApp
          </a>

          <div className="flex flex-wrap justify-center gap-3">
            {badges.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1.5 text-sm text-gray-600 font-medium"
              >
                <Check className="h-4 w-4 text-[var(--funil-yellow)]" />
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
