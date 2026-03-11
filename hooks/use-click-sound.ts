"use client"

import { useCallback, useRef } from "react"

type AudioBufferCache = Map<string, AudioBuffer>

type PlayOptions = {
  start?: number
  duration?: number
}

const NewAudioContext =
  typeof window !== "undefined"
    ? (window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext)
    : null

export function useClickSound(defaultPath = "/click.wav", defaultOptions?: PlayOptions) {
  const audioContextRef = useRef<AudioContext | null>(null)
  const audioCacheRef = useRef<AudioBufferCache>(new Map())
  const pendingLoadsRef = useRef<Map<string, Promise<AudioBuffer>>>(new Map())

  const ensureContext = () => {
    if (!NewAudioContext) {
      return null
    }

    if (!audioContextRef.current) {
      audioContextRef.current = new NewAudioContext()
    }

    return audioContextRef.current
  }

  const decodeAudio = async (context: AudioContext, path: string) => {
    const existing = audioCacheRef.current.get(path)
    if (existing) {
      return existing
    }

    const pending = pendingLoadsRef.current.get(path)
    if (pending) {
      return pending
    }

    const loadPromise = fetch(path)
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Falha ao carregar áudio: ${response.status} ${response.statusText}`)
        }
        const arrayBuffer = await response.arrayBuffer()
        return await new Promise<AudioBuffer>((resolve, reject) => {
          context.decodeAudioData(
            arrayBuffer,
            (buffer) => resolve(buffer),
            (error) => reject(error ?? new Error("decodeAudioData falhou")),
          )
        })
      })
      .then((buffer) => {
        audioCacheRef.current.set(path, buffer)
        pendingLoadsRef.current.delete(path)
        return buffer
      })
      .catch((error) => {
        pendingLoadsRef.current.delete(path)
        throw error
      })

    pendingLoadsRef.current.set(path, loadPromise)
    return loadPromise
  }

  return useCallback(
    (path?: string, options?: PlayOptions) => {
      const context = ensureContext()

      if (!context) {
        return
      }

      void context.resume().catch(() => {
        // Ignora falhas ao retomar o contexto (ex.: bloqueio do navegador)
      })

      const targetPath = path ?? defaultPath
      const playOptions = {
        start: options?.start ?? defaultOptions?.start ?? 0,
        duration: options?.duration ?? defaultOptions?.duration,
      }

      const playBuffer = (buffer: AudioBuffer) => {
        const source = context.createBufferSource()
        source.buffer = buffer
        source.connect(context.destination)

        try {
          source.start(0, playOptions.start, playOptions.duration)
        } catch (error) {
          // start pode lançar em valores inválidos; nesse caso, ignoramos
          // pois pode ser apenas um limite maior que o tamanho do áudio
        }
      }

      const cachedBuffer = audioCacheRef.current.get(targetPath)
      if (cachedBuffer) {
        playBuffer(cachedBuffer)
        return
      }

      void decodeAudio(context, targetPath)
        .then((buffer) => {
          playBuffer(buffer)
        })
        .catch(() => {
          // Falha ao carregar/decodar o áudio -> ignorar
        })
    },
    [defaultOptions?.duration, defaultOptions?.start, defaultPath],
  )
}

