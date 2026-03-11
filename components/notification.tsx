"use client"

import { useEffect, useState } from "react"

interface NotificationProps {
  show: boolean
  amount: number
  onComplete: () => void
}

export function Notification({ show, amount, onComplete }: NotificationProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (show) {
      setVisible(true)
      const timer = setTimeout(() => {
        setVisible(false)
        setTimeout(onComplete, 300) // Wait for fade out animation
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [show, onComplete])

  if (!visible) return null

  return (
    <div className="fixed top-20 right-4 z-50 animate-in slide-in-from-right duration-500">
      <div className="bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2">
        <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
        <span className="font-medium">Venda realizada: +R$ {amount.toFixed(2)}</span>
      </div>
    </div>
  )
}
