"use client"

import { wrap } from "@/components/section"
import { useTheme } from "@teispace/next-themes"
import { Moon, Sun } from "lucide-react"

export function TopBar() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <header className="sticky top-0 z-20 bg-linear-to-br from-gradient-start/50 to-gradient-end/50 drop-shadow-xs backdrop-blur-xl">
    <div className={`${wrap} flex items-center justify-between py-2 text-[0.9375rem]`}>
      <a href="#" className="text-pizarra no-underline hover:text-tinta">juanmanuel.cl</a>
      <div className="flex items-center gap-6">
        <nav aria-label="Principal" className="hidden gap-6 sm:flex">
          <a href="#proyectos" className="text-pizarra hover:text-tinta">Proyectos</a>
          <a href="#contacto" className="text-pizarra hover:text-tinta">Contacto</a>
        </nav>
        <button
          type="button"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="relative grid size-11 place-items-center rounded-full text-pizarra hover:bg-papel-2 hover:text-tinta"
        >
          <Sun className="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Cambiar tema</span>
        </button>
      </div>
    </div>
    </header>
  )
}
