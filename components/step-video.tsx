"use client"

import { Button } from "@/components/ui/button"

interface StepVideoProps {
  onContinue: () => void
  videoEmbedUrl?: string
}

export function StepVideo({ onContinue, videoEmbedUrl }: StepVideoProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Assista o vídeo abaixo
          </h2>
          <p className="text-gray-600 mb-8">
            É super curto, 1 minuto
          </p>

          <div className="aspect-video rounded-xl overflow-hidden bg-gray-200 border border-gray-300 mb-8">
            {videoEmbedUrl ? (
              <iframe
                src={videoEmbedUrl}
                title="Vídeo explicativo"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500">
                [Embed do vídeo — configure videoEmbedUrl]
              </div>
            )}
          </div>

          <Button
            onClick={onContinue}
            className="w-full max-w-sm mx-auto py-6 text-lg font-semibold rounded-xl bg-[var(--funil-yellow)] hover:bg-[var(--funil-yellow-dark)] text-gray-900 border-0"
          >
            JÁ ASSISTI, CONTINUAR
          </Button>
        </div>
      </div>
    </div>
  )
}
