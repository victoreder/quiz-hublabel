"use client"

const LOGO_URL = "https://xnfmuxuvnkhwoymxgmbw.supabase.co/storage/v1/object/public/versoes/LOGO.png"

/** Progresso só aparece até a etapa 7 (Te interessa ter acesso...) */
const PROGRESS_UNTIL_STEP = 7

interface HeaderProps {
  currentStep?: number
}

export function Header({ currentStep }: HeaderProps) {
  const showProgress = currentStep != null && currentStep <= PROGRESS_UNTIL_STEP
  const progressPercent = showProgress ? (currentStep / PROGRESS_UNTIL_STEP) * 100 : 0

  return (
    <header className="shadow-sm bg-[var(--funil-yellow)]">
      <div className="container mx-auto px-6 py-3 flex flex-col gap-2">
        <div className="flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOGO_URL}
            alt="Hub Label"
            className="h-8 w-auto object-contain"
          />
        </div>
        {showProgress && (
          <div className="space-y-1">
            <div className="flex justify-between items-center text-sm font-medium text-gray-800">
              <span>Progresso</span>
              <span>{currentStep}/{PROGRESS_UNTIL_STEP}</span>
            </div>
            <div className="h-1.5 rounded-full bg-gray-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-gray-800 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
