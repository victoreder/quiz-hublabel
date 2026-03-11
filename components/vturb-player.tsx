"use client"

import { useEffect, useRef } from "react"

interface VturbPlayerProps {
  playerId: string
  scriptUrl: string
  className?: string
}

export function VturbPlayer({ playerId, scriptUrl, className }: VturbPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const element = document.createElement("vturb-smartplayer")
    element.id = playerId
    element.setAttribute("style", "display: block; margin: 0 auto; width: 100%; max-width: 400px;")
    container.appendChild(element)

    const script = document.createElement("script")
    script.src = scriptUrl
    script.async = true
    document.head.appendChild(script)

    return () => {
      container.innerHTML = ""
      script.remove()
    }
  }, [playerId, scriptUrl])

  return <div ref={containerRef} className={className} />
}
