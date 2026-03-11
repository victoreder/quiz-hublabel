"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const COLORS = [
  { name: "Verde claro", value: "#34d399" },
  { name: "Verde", value: "#059669" },
  { name: "Verde escuro", value: "#047857" },
  { name: "Verde água", value: "#0d9488" },
  { name: "Azul claro", value: "#60a5fa" },
  { name: "Azul", value: "#2563eb" },
  { name: "Azul escuro", value: "#1d4ed8" },
  { name: "Azul marinho", value: "#1e40af" },
  { name: "Ciano claro", value: "#22d3ee" },
  { name: "Ciano", value: "#06b6d4" },
  { name: "Ciano escuro", value: "#0891b2" },
  { name: "Roxo claro", value: "#a78bfa" },
  { name: "Roxo", value: "#7c3aed" },
  { name: "Roxo escuro", value: "#6d28d9" },
  { name: "Violeta", value: "#8b5cf6" },
  { name: "Rosa claro", value: "#f472b6" },
  { name: "Rosa", value: "#db2777" },
  { name: "Rosa escuro", value: "#be185d" },
  { name: "Vermelho claro", value: "#f87171" },
  { name: "Vermelho", value: "#dc2626" },
  { name: "Vermelho escuro", value: "#b91c1c" },
  { name: "Laranja claro", value: "#fb923c" },
  { name: "Laranja", value: "#ea580c" },
  { name: "Laranja escuro", value: "#c2410c" },
  { name: "Âmbar claro", value: "#fbbf24" },
  { name: "Amarelo", value: "#eab308" },
  { name: "Âmbar escuro", value: "#d97706" },
  { name: "Cinza claro", value: "#6b7280" },
  { name: "Cinza", value: "#4b5563" },
  { name: "Cinza escuro", value: "#374151" },
  { name: "Preto", value: "#020617" },
] as const

interface StepCustomizationProps {
  onPreview: (name: string, color: string) => void
}

export function StepCustomization({ onPreview }: StepCustomizationProps) {
  const [name, setName] = useState("")
  const [selectedColor, setSelectedColor] = useState(COLORS[0])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    onPreview(name.trim(), selectedColor.value)
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Escolha o nome e a cor do seu SaaS
          </h2>
          <p className="text-gray-600 mb-10">
            Veja como ele vai ficar com a sua marca
          </p>

          <form onSubmit={handleSubmit} className="space-y-8 text-left">
            <div>
              <label htmlFor="saas-name" className="block text-sm font-medium text-gray-700 mb-2">
                Nome do SaaS
              </label>
              <Input
                id="saas-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: ConectaZap, ZapPro, SendFlow..."
                className="w-full py-3 rounded-xl border-gray-200"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Cor
              </label>
              <div className="flex flex-wrap gap-2">
                {COLORS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setSelectedColor(c)}
                    className={`w-7 h-7 rounded-lg border-2 flex-shrink-0 transition-all ${
                      selectedColor.value === c.value
                        ? "border-gray-900 ring-2 ring-offset-1 ring-gray-400 scale-110"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    style={{ backgroundColor: c.value }}
                    title={c.name}
                  />
                ))}
              </div>
              <p className="mt-2 text-sm text-gray-500">{selectedColor.name}</p>
            </div>

            <Button
              type="submit"
              disabled={!name.trim()}
              className="w-full py-6 text-lg font-semibold rounded-xl bg-[var(--funil-yellow)] hover:bg-[var(--funil-yellow-dark)] text-gray-900 border-0 disabled:opacity-50"
            >
              VER PREVIEW
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
