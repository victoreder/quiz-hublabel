"use client"

interface PopupProps {
  show: boolean
  onContinue: () => void
}

export function Popup({ show, onContinue }: PopupProps) {
  if (!show) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center animate-in zoom-in duration-300">
        <div className="text-4xl mb-4">🏆</div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">TROFÉU DESBLOQUEADO: TOPO DE FUNIL</h2>
        <div className="text-gray-700 space-y-3 mb-6 text-left">
          <p>Olha só… tu começou bem. 👌</p>
          <p>A maioria nem clica no botão, e tu já tá aqui.</p>
          <p>Mas se acha que já sabe de tudo… tá enganado. 😂</p>
          <p>
            Talvez, se chegar até o final, você possa ter acesso à estrutura que vende todos os dias no automático. 🤫💸
          </p>
          <p className="font-semibold">🎯 Cada passo certo = recompensa. 💲</p>
          <p>Vai seguir ou vai correr pro colo do guru?</p>
        </div>
        <button
          onClick={onContinue}
          className="w-full bg-[#0095f6] text-white py-3 px-6 rounded-lg font-medium hover:bg-[#0085e6] transition-colors"
        >
          Continuar
        </button>
      </div>
    </div>
  )
}
