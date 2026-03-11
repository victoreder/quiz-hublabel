"use client"

import React from "react"
import { Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import "./step-preview.css"

interface StepPreviewProps {
  saasName: string
  saasColor: string
  onContinue: () => void
}

const MenuIconGrid = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
)
const MenuIconChat = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
)
const MenuIconUsers = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

const FUNNEL_ETAPAS = [
  { nome: "Contato Inicial", quantidade: 120, percentual: 100 },
  { nome: "Qualificação", quantidade: 78, percentual: 65 },
  { nome: "Apresentação", quantidade: 50, percentual: 42 },
  { nome: "Proposta", quantidade: 34, percentual: 28 },
  { nome: "Fechado", quantidade: 12, percentual: 10 },
]

/* Cor escolhida em RGB — substitui #25d366 rgb(37, 211, 102) em todo o preview (sem degradê) */
function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const m = hex.replace(/^#/, "").match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i)
  if (!m) return null
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) }
}

const PREVIEW_PRIMARY_RGB = { r: 37, g: 211, b: 102 }

const CONVERSAS_POR_DIA = [
  { label: "Seg", valor: 142 },
  { label: "Ter", valor: 168 },
  { label: "Qua", valor: 155 },
  { label: "Qui", valor: 189 },
  { label: "Sex", valor: 201 },
  { label: "Sáb", valor: 178 },
  { label: "Dom", valor: 165 },
]

export function StepPreview({ saasName, saasColor, onContinue }: StepPreviewProps) {
  const rgb = hexToRgb(saasColor) ?? PREVIEW_PRIMARY_RGB
  const previewVars = {
    "--preview-r": rgb.r,
    "--preview-g": rgb.g,
    "--preview-b": rgb.b,
  } as React.CSSProperties
  const maxConversas = Math.max(...CONVERSAS_POR_DIA.map((d) => d.valor))

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-10">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2 flex-wrap">
            Olha só o {saasName} <Flame className="h-8 w-8 text-[var(--funil-yellow)]" />
          </h2>
          <p className="text-gray-600 mb-6">
            É assim que seus clientes vão ver o sistema
          </p>
        </div>

        <div
          className="preview-dashboard rounded-2xl overflow-hidden border border-gray-200 shadow-xl"
          style={{ minHeight: "520px", ...previewVars }}
        >
          <div className="app-layout">
            <div className="main-content">
              <div className="header">
                <div className="header-info">
                  <h1>Dashboard</h1>
                  <p>Acompanhe suas métricas e performance em tempo real</p>
                </div>
                <div className="header-actions">
                  <button type="button" className="btn-refresh">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="23,4 23,10 17,10" />
                      <polyline points="1,20 1,14 7,14" />
                      <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
                    </svg>
                    Atualizar
                  </button>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-header">
                    <span className="stat-title">Total de disparos</span>
                  </div>
                  <div className="stat-value">2.847</div>
                  <div className="stat-change positive">+12,5% vs período anterior</div>
                </div>
                <div className="stat-card">
                  <div className="stat-header">
                    <span className="stat-title">Conexões ativas</span>
                  </div>
                  <div className="stat-value">4</div>
                  <div className="stat-change neutral">—</div>
                </div>
                <div className="stat-card">
                  <div className="stat-header">
                    <span className="stat-title">Total de conexões</span>
                  </div>
                  <div className="stat-value">5</div>
                  <div className="stat-change neutral">—</div>
                </div>
                <div className="stat-card">
                  <div className="stat-header">
                    <span className="stat-title">Média por conexão</span>
                  </div>
                  <div className="stat-value">569</div>
                  <div className="stat-change positive">+8,2%</div>
                </div>
              </div>

              <section className="dashboard-section">
                <div className="dashboard-section-header">
                  <div className="dashboard-section-icon">
                    <MenuIconChat />
                  </div>
                  <h2 className="dashboard-section-title">Conversas</h2>
                </div>
                <div className="stats-grid-compact">
                  <div className="stat-card-compact">
                    <div className="stat-title">Total conversas</div>
                    <div className="stat-value">1.284</div>
                    <div className="stat-trend positive">+12% vs período anterior</div>
                  </div>
                  <div className="stat-card-compact">
                    <div className="stat-title">Respondidas via IA</div>
                    <div className="stat-value">924</div>
                    <div className="stat-progress-wrap">
                      <div className="stat-progress-fill" style={{ width: "72%" }} />
                    </div>
                    <div className="stat-progress-pct">72% do total</div>
                  </div>
                  <div className="stat-card-compact">
                    <div className="stat-title">Tempo médio (abertura)</div>
                    <div className="stat-value">4 min</div>
                    <div className="stat-trend positive">-5s vs média</div>
                  </div>
                  <div className="stat-card-compact">
                    <div className="stat-title">Tempo médio (conclusão)</div>
                    <div className="stat-value">2,5 h</div>
                    <div className="stat-progress-pct">Duração média do atendimento</div>
                  </div>
                </div>
                <div className="dashboard-status-divider">
                  <span>Status dos Atendimentos</span>
                </div>
                <div className="status-cards-row">
                  <div className="status-card">
                    <div className="status-card-left">
                      <span className="status-dot aberto" />
                      <span className="status-card-label">Em aberto</span>
                    </div>
                    <span className="status-card-value">156</span>
                  </div>
                  <div className="status-card">
                    <div className="status-card-left">
                      <span className="status-dot aguardando" />
                      <span className="status-card-label">Aguardando</span>
                    </div>
                    <span className="status-card-value">42</span>
                  </div>
                  <div className="status-card">
                    <div className="status-card-left">
                      <span className="status-dot fechadas" />
                      <span className="status-card-label">Fechadas</span>
                    </div>
                    <span className="status-card-value">1.086</span>
                  </div>
                </div>
                <div className="chart-container compact">
                  <div className="chart-header">
                    <div>
                      <div className="chart-title">Conversas por dia</div>
                      <div className="chart-subtitle">Novas conversas no período</div>
                    </div>
                  </div>
                  <div className="chart-canvas-wrap chart-bars">
                    {CONVERSAS_POR_DIA.map((d) => (
                      <div key={d.label} className="chart-bar-item">
                        <div className="chart-bar-track">
                          <div
                            className="chart-bar-fill"
                            style={{ height: `${(d.valor / maxConversas) * 100}%` }}
                          />
                        </div>
                        <span className="chart-bar-label">{d.label}</span>
                        <span className="chart-bar-value">{d.valor}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="dashboard-section">
                <div className="dashboard-section-header">
                  <div className="dashboard-section-icon">
                    <MenuIconUsers />
                  </div>
                  <h2 className="dashboard-section-title">Performance por Atendente</h2>
                </div>
                <div className="performance-atendentes-wrap">
                  <table className="performance-atendentes-table">
                    <thead>
                      <tr>
                        <th>Atendente</th>
                        <th>Qtd. atendimentos</th>
                        <th>Tempo médio abertura</th>
                        <th>Tempo médio fechamento</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>Maria Silva</td><td>312</td><td>3 min</td><td>2,1 h</td></tr>
                      <tr><td>João Santos</td><td>284</td><td>4 min</td><td>2,8 h</td></tr>
                      <tr><td>Ana Costa</td><td>198</td><td>5 min</td><td>2,5 h</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="dashboard-section">
                <div className="crm-section-top">
                  <div className="dashboard-section-header">
                    <div className="dashboard-section-icon">
                      <MenuIconGrid />
                    </div>
                    <h2 className="dashboard-section-title">CRM</h2>
                  </div>
                  <div className="filter-wrap-box">
                    <label className="filter-label">Filtrar por quadro</label>
                    <select className="filter-select">
                      <option value="">Todos os quadros</option>
                    </select>
                  </div>
                </div>
                <div className="chart-container compact">
                  <h3 className="chart-subtitle funnel-title">Taxa de Conversão</h3>
                  <div className="funnel-visual">
                    {FUNNEL_ETAPAS.map((e, i) => (
                      <React.Fragment key={e.nome}>
                        <div className="funnel-visual-bar">
                          <div className="funnel-bar-fill" style={{ width: `${e.percentual}%` }} />
                          <div className="funnel-bar-text">
                            <span>{e.nome}</span>
                            <span>{e.percentual === 100 ? e.quantidade : `${e.quantidade} (${e.percentual}%)`}</span>
                          </div>
                        </div>
                        {i < FUNNEL_ETAPAS.length - 1 && <div className="funnel-visual-connector" />}
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="funnel-visual-footer">
                    <div className="footer-item">
                      <p>10%</p>
                      <p>Conversão Total</p>
                    </div>
                    <div className="footer-sep" />
                    <div className="footer-item highlight">
                      <p>R$ 45k</p>
                      <p>Valor Fechado</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            onClick={onContinue}
            className="w-full max-w-sm mx-auto py-6 text-lg font-semibold rounded-xl bg-[var(--funil-yellow)] hover:bg-[var(--funil-yellow-dark)] text-gray-900 border-0"
          >
            QUERO TER O MEU
          </Button>
        </div>
      </div>
    </div>
  )
}
