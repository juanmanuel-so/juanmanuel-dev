"use client"

import { useTheme } from "@teispace/next-themes"
import { Menu, Moon, Sun, X } from "lucide-react"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
import React from "react"

const navItems = [
  { title: "Sobre mí", href: "#presentacion" },
  { title: "Stack", href: "#stack" },
  { title: "Enfoque y habilidades", href: "#enfoque" },
  { title: "Proyectos", href: "#proyectos" },
  { title: "Contacto", href: "#contacto" },
]

export function TopBar() {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = React.useState(false)

  return (
    <header className="fixed z-20 w-full backdrop-blur-xl bg-linear-to-br from-gradient-start/50 to-gradient-end/50 drop-shadow-xs">
      <div className="flex flex-row items-center justify-between px-4 sm:px-6 py-1">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
        </Button>
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {navItems.map((item) => (
              <NavigationMenuItem key={item.href}>
                <NavigationMenuLink href={item.href} className={navigationMenuTriggerStyle() + " text-sm"}>
                  {item.title}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Cambiar tema</span>
        </Button>
      </div>
      {open && (
        <nav id="mobile-nav" className="md:hidden border-t border-foreground/10 px-4 pb-3">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium hover:bg-foreground/10"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
