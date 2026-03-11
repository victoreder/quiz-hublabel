"use client"

import { CircleDollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"

const ROWS = [
  { clients: 10, revenue: "R$1.970", profit: "R$1.890" },
  { clients: 30, revenue: "R$5.910", profit: "R$5.830" },
  { clients: 50, revenue: "R$9.850", profit: "R$9.770" },
  { clients: 100, revenue: "R$19.700", profit: "R$19.620" },
] as const

interface StepRevenueSimProps {
  onContinue: () => void
}

export function StepRevenueSim({ onContinue }: StepRevenueSimProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Isso é o que você pode faturar
          </h2>
          <p className="text-gray-600 mb-10">
            Cobrando R$197/mês por cliente, quanto você faturaria?
          </p>

          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm mb-8">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 font-semibold text-gray-700">Clientes</th>
                  <th className="px-4 py-3 font-semibold text-gray-700">Faturamento/mês</th>
                  <th className="px-4 py-3 font-semibold text-gray-700">Lucro</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr
                    key={row.clients}
                    className={`border-b border-gray-100 last:border-0 ${
                      row.clients === 100 ? "bg-amber-50 font-semibold" : "bg-white"
                    }`}
                  >
                    <td className={`px-4 py-3 ${row.clients === 100 ? "border-l-4 border-l-[var(--funil-yellow)]" : ""}`}>
                      <span className={row.clients === 100 ? "text-gray-900" : "text-gray-800"}>
                        {row.clients} clientes
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={row.clients === 100 ? "text-[var(--funil-yellow-dark)]" : "text-gray-700"}>
                        {row.revenue}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={row.clients === 100 ? "text-[var(--funil-yellow-dark)]" : "text-gray-600"}>
                        {row.profit}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm text-gray-600 mb-6 flex items-center justify-center gap-2">
            <CircleDollarSign className="h-4 w-4 flex-shrink-0 text-[var(--funil-yellow)]" />
            Lucro líquido (custo fixo: ~R$80/mês servidor) — Sem royalties. Sem mensalidade pra nós. 100% seu.
          </p>

          <Button
            onClick={onContinue}
            className="w-full max-w-sm mx-auto py-6 text-lg font-semibold rounded-xl bg-[var(--funil-yellow)] hover:bg-[var(--funil-yellow-dark)] text-gray-900 border-0"
          >
            CONTINUAR
          </Button>
        </div>
      </div>
    </div>
  )
}
