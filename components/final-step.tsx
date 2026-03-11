"use client"

interface FinalStepProps {
  userName: string
  onComplete: () => void
}

export function FinalStep({ userName, onComplete }: FinalStepProps) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl p-8 shadow-sm">
        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p className="text-xl font-semibold text-gray-800">
            {userName}, a partir de hoje você vai parar de rodar em círculos.
          </p>

          <p>Vai parar de perder tempo ouvindo quem diz que pra vender sem aparecer no automático você precisa de:</p>

          <div className="space-y-2 ml-4">
            <p>❌ VSL de 30 minutos</p>
            <p>❌ Páginas gigantes e cheias de enrolação</p>
            <p>❌ Funis com 18 automações</p>
            <p>❌ WhatsApp e Direct o dia todo</p>
          </div>

          <p>
            Nada disso. Aqui o jogo é simples e direto: 🤖 usar Inteligência Artificial de forma estratégica, 🚫 ignorar
            métodos teóricos que só enrolam e 🎯 direcionar o tráfego certo, na hora certa, para a oferta certa.
          </p>

          <p>
            O resultado? 😎 O lead presta atenção, se envolve, cria confiança e compra — muitas vezes sem perceber que
            foi conduzido até lá.
          </p>

          <p>E você? 🙌 Não apareceu, não se expôs e não perdeu horas criando conteúdo que ninguém vê.</p>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={onComplete}
            className="bg-[#0095f6] text-white rounded-lg font-medium text-lg hover:bg-[#0085e6] transition-colors shadow-lg leading-4 tracking-normal px-2.5 py-4"
          >
            QUERO DESCOBRIR AGORA 
          </button>
        </div>
      </div>
    </div>
  )
}
