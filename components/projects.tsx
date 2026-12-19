type Project = {
  name: string
  description: string
  builtWith: string
  links: { label: string; href: string }[]
  preview: "paleta" | "ondas"
}

const projects: Project[] = [
  {
    name: "Oklocher",
    description: "Editor de paletas de colores en OKLCH para desarrolladores. Elige y agrega colores sin pelear con los números.",
    builtWith: "Next.js 16, Node, Vercel",
    links: [
      { label: "Abrir Oklocher", href: "https://oklocher.juanmanuel.cl" },
      { label: "Ver código", href: "https://github.com/juanmanuel-so" },
    ],
    preview: "paleta",
  },
  {
    name: "tiktokling",
    description: "Lee el chat de un live de TikTok y lo narra en voz alta, en tiempo real.",
    builtWith: "Next.js, TikTok Live, tiempo real",
    links: [{ label: "Abrir tiktokling", href: "https://tiktokling.juanmanuel.cl" }],
    preview: "ondas",
  },
]

const swatches = [
  "oklch(.92 .06 245)", "oklch(.80 .12 245)", "oklch(.68 .17 245)",
  "oklch(.52 .15 250)", "oklch(.38 .11 260)", "oklch(.26 .08 275)",
]
const bars = [30, 65, 100, 55, 80, 35, 70, 45, 90, 25]

function Preview({ kind }: { kind: Project["preview"] }) {
  if (kind === "paleta") {
    return (
      <div aria-hidden className="flex aspect-[16/10] overflow-hidden rounded-xl">
        {swatches.map((c) => (
          <span key={c} className="flex-1" style={{ background: c }} />
        ))}
      </div>
    )
  }
  return (
    <div aria-hidden className="grid aspect-[16/10] place-items-center rounded-xl bg-ebano">
      <div className="flex h-2/5 items-center gap-1.5">
        {bars.map((h, i) => (
          <span key={i} className="w-2 rounded bg-[#4DB4F5]" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  )
}

export function Projects() {
  return (
    <div className="mt-8 border-t border-linea">
      {projects.map((project) => (
        <article
          key={project.name}
          className="grid items-center gap-[clamp(1.5rem,4vw,4rem)] border-b border-linea py-12 md:grid-cols-[7fr_5fr]"
        >
          <Preview kind={project.preview} />
          <div>
            <h3 className="mb-3 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
              {project.name}
            </h3>
            <p className="mb-4 max-w-[40ch] text-pizarra">{project.description}</p>
            <p className="mb-5 text-[0.9375rem]">{project.builtWith}</p>
            <div className="flex flex-wrap gap-5">
              {project.links.map((link) => (
                <a
                  key={link.href + link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline decoration-azul decoration-2 underline-offset-4"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
