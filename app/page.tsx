import Image from "next/image"
import { Contact } from "@/components/contact"
import { Focus } from "@/components/focus"
import Piano from "@/components/piano/piano"
import { Projects } from "@/components/projects"
import { Heading, Lead, Section, twoCols, wrap } from "@/components/section"
import { Skills } from "@/components/skills"
import { Stack } from "@/components/stack"
import { TopBar } from "@/components/top-bar"

const facts = [
  { label: "Formación", value: "Ingeniero Civil Informático" },
  { label: "Trabajo", value: "Aplicaciones empresariales en Node.js" },
  { label: "Experiencia", value: "Más de 3 años con mi stack actual" },
]

export default function Home() {
  return (
    <>
      <header className={`${wrap} grid min-h-svh grid-rows-[auto_1fr_auto]`}>
        <TopBar />
        <div className="grid gap-5 self-center pt-8 pb-12">
          <Image
            src="/JuanManuel-gradient.svg"
            alt="Juan Manuel"
            width={300}
            height={97}
            priority
            className="-ml-1.5 h-auto w-[clamp(11rem,22vw,15rem)] dark:brightness-140 dark:saturate-90"
          />
          <h1 className="max-w-[12ch] text-[clamp(2.75rem,7.2vw,6.25rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
            Desarrollador web fullstack
          </h1>
          <p className="max-w-[34rem] text-[1.1875rem] leading-relaxed text-pizarra">
            Ingeniero Civil Informático. Construyo aplicaciones empresariales con Node.js y Next.js, y me gustan los
            problemas que piden una solución creativa.
          </p>
        </div>
        <div className="pb-6">
          <Piano />
        </div>
      </header>

      <main>
        <Section id="sobre-mi">
          <div className={twoCols}>
            <Heading>Sobre mí</Heading>
            <div>
              <p className="mb-10 max-w-[30ch] text-[clamp(1.375rem,2.4vw,1.875rem)] leading-[1.35] tracking-[-0.01em]">
                Hago aplicaciones web de punta a punta: desde la base de datos hasta la última animación de la interfaz.
              </p>
              <dl className="border-t border-linea">
                {facts.map((fact) => (
                  <div key={fact.label} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-linea py-4">
                    <dt className="text-pizarra">{fact.label}</dt>
                    <dd className="font-semibold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Section>

        <Section id="stack">
          <div className={twoCols}>
            <div>
              <Heading>Mi stack</Heading>
              <Lead>
                Lo uso desde mis proyectos académicos y es con lo que trabajo más cómodo. Si un proyecto pide otra
                herramienta, la aprendo.
              </Lead>
            </div>
            <Stack />
          </div>
        </Section>

        <Section id="enfoque">
          <Heading>Cómo trabajo</Heading>
          <Lead>Tres ideas que separan una aplicación que funciona de una que encanta.</Lead>
          <Focus />
        </Section>

        <Section id="habilidades">
          <Heading>Habilidades</Heading>
          <Skills />
        </Section>

        <Section id="proyectos">
          <Heading>Proyectos</Heading>
          <Lead>Proyectos en los que he trabajado, para instituciones y por mi cuenta.</Lead>
          <Projects />
        </Section>

        <Section id="contacto">
          <Heading className="max-w-[10ch] text-[clamp(3rem,9vw,8rem)]">¿Tienes un proyecto en mente?</Heading>
          <Lead>Escríbeme y conversemos.</Lead>
          <Contact />
        </Section>
      </main>

      <footer className={`${wrap} pt-8 pb-12 text-[0.9375rem] text-pizarra`}>
        Juan Manuel Sandoval Olavarría, 2026
      </footer>
    </>
  )
}
