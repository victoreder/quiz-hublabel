"use client"

import { Button } from "@/components/ui/button"

interface StepAuthorityProps {
  onContinue: () => void
  printImageSrc?: string
}

export function StepAuthority({ onContinue, printImageSrc }: StepAuthorityProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            E eu? Já faturei mais de R$107.000 com esse mesmo sistema.
          </h2>
          <p className="text-gray-600 mb-8">
            Não é teoria. Eu uso, eu vendo, eu faturo. E você vai ter o mesmo sistema na sua mão.
          </p>

          <div className="rounded-xl overflow-hidden mb-8 min-h-[200px] flex items-center justify-center">
            {printImageSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={printImageSrc}
                alt="Print do faturamento"
                className="w-full h-auto object-contain max-h-[400px]"
              />
            ) : (
              <div className="p-8 text-gray-500">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://xnfmuxuvnkhwoymxgmbw.supabase.co/storage/v1/object/public/imagem/IMG_5519.jpg"
                  alt="Print de faturamento real acima de R$107.000"
                  className="w-full h-auto object-contain max-h-[400px]"
                />
              </div>
            )}
          </div>

          <Button
            onClick={onContinue}
            className="w-full max-w-sm mx-auto py-6 text-lg font-semibold rounded-xl bg-[var(--funil-yellow)] hover:bg-[var(--funil-yellow-dark)] text-gray-900 border-0"
          >
            EU VOU SER O PRÓXIMO
          </Button>
        </div>
      </div>
    </div>
  )
}
