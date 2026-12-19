"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const frequencies: Record<string, number> = {
  C: 261.63, "C#": 277.18, D: 293.66, "D#": 311.13, E: 329.63,
  F: 349.23, "F#": 369.99, G: 392.0, "G#": 415.3, A: 440.0,
}

// Each white key is a section of the page.
const whiteKeys = [
  { note: "C", label: "Sobre mí", href: "#sobre-mi" },
  { note: "D", label: "Stack", href: "#stack" },
  { note: "E", label: "Enfoque", href: "#enfoque" },
  { note: "F", label: "Habilidades", href: "#habilidades" },
  { note: "G", label: "Proyectos", href: "#proyectos" },
  { note: "A", label: "Contacto", href: "#contacto" },
]

// Black keys sit on the boundary after the white key at this index.
const blackKeys = [
  { note: "C#", after: 1, name: "do sostenido" },
  { note: "D#", after: 2, name: "re sostenido" },
  { note: "F#", after: 4, name: "fa sostenido" },
  { note: "G#", after: 5, name: "sol sostenido" },
]

export default function Piano() {
  const audioRef = useRef<AudioContext | null>(null)
  const [sounding, setSounding] = useState<string | null>(null)
  const [intro, setIntro] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 1200)
    return () => clearTimeout(t)
  }, [])

  const play = (note: string) => {
    if (typeof window === "undefined") return
    audioRef.current ??= new AudioContext()
    const ctx = audioRef.current
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const t = ctx.currentTime
    osc.type = "triangle"
    osc.frequency.value = frequencies[note]
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.14, t + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9)
    osc.connect(gain).connect(ctx.destination)
    osc.start(t)
    osc.stop(t + 0.95)
    setSounding(note)
    setTimeout(() => setSounding((n) => (n === note ? null : n)), 220)
  }

  return (
    <div>
      <p id="piano-pista" className="mb-3 text-[0.9375rem] text-pizarra">
        Toca una tecla para escucharla e ir a esa sección.
      </p>
      <nav aria-label="Secciones" aria-describedby="piano-pista" className={cn("teclado", intro && "entrando")}>
        {whiteKeys.map((key) => (
          <a
            key={key.note}
            href={key.href}
            className={cn("tecla", sounding === key.note && "sonando")}
            onPointerDown={() => play(key.note)}
            onKeyDown={(e) => e.key === "Enter" && play(key.note)}
          >
            <span>{key.label}</span>
          </a>
        ))}
        {blackKeys.map((key) => (
          <button
            key={key.note}
            type="button"
            aria-label={`Tocar ${key.name}`}
            className={cn("negra", sounding === key.note && "sonando")}
            style={{ left: `calc(0.75rem + (100% - 1.5rem) / 6 * ${key.after})` }}
            onPointerDown={() => play(key.note)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && play(key.note)}
          />
        ))}
      </nav>
    </div>
  )
}
