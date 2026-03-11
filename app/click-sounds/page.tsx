"use client"

import Link from "next/link"
import { useClickSound } from "@/hooks/use-click-sound"

type ClickSoundOption = {
  id: string
  label: string
  description: string
  file: string
  start?: number
  duration?: number
}

const clickSounds: ClickSoundOption[] = [
  {
    id: "default",
    label: "Clique padrão",
    description: "Som atualmente aplicado nas etapas do funil (primeiro 1s do MP3 enviado)",
    file: "/mouse-click.mp3",
    duration: 1,
  },
  { id: "mouse-a", label: "Mouse A", description: "Clique seco com ataque rápido", file: "/click-mouse-a.wav" },
  { id: "mouse-b", label: "Mouse B", description: "Clique com corpo médio e curta cauda", file: "/click-mouse-b.wav" },
  { id: "mouse-c", label: "Mouse C", description: "Clique metálico com agudos destacados", file: "/click-mouse-c.wav" },
  { id: "soft", label: "Clique suave", description: "Alternativa leve, menos metálica", file: "/click-soft.wav" },
  { id: "sharp", label: "Clique afiado", description: "Som mais brilhante e agudo", file: "/click-sharp.wav" },
  { id: "wood", label: "Clique amadeirado", description: "Clique com ressonância grave", file: "/click-wood.wav" },
]

export default function ClickSoundsPage() {
  const playSound = useClickSound()

  return (
    <div className="min-h-screen bg-gray-100 py-16">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Biblioteca de Cliques</h1>
        <p className="text-gray-600 mb-8">
          Teste diferentes variações de sons de clique e escolha a que melhor se adequa à experiência do seu funil.
        </p>

        <div className="grid gap-4">
          {clickSounds.map((sound) => (
            <div
              key={sound.id}
              className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white border border-gray-200 rounded-xl p-4 shadow-sm"
            >
              <div>
                <h2 className="text-lg font-semibold text-gray-900">{sound.label}</h2>
                <p className="text-sm text-gray-500">{sound.description}</p>
                <p className="text-xs text-gray-400 mt-1">{sound.file.slice(1)}</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => playSound(sound.file, { start: sound.start, duration: sound.duration })}
                  className="bg-[#0095f6] hover:bg-[#0085e6] text-white font-medium px-4 py-2 rounded-lg transition-colors"
                >
                  Reproduzir
                </button>
                <Link
                  href={sound.file}
                  download
                  className="border border-gray-300 text-gray-700 hover:text-gray-900 hover:border-gray-400 font-medium px-4 py-2 rounded-lg transition-colors"
                >
                  Download
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

