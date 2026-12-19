const principles = [
  {
    name: "Moderno",
    sub: "Tecnologías de hoy",
    text: "Herramientas bien documentadas y con comunidad, para que el proyecto sea fácil de mantener y escalar.",
  },
  {
    name: "Creativo",
    sub: "Fuera de lo común",
    text: "Buscar la idea que diferencia a la aplicación del resto del mercado.",
  },
  {
    name: "Eficiente",
    sub: "Útil, no desechable",
    text: "Que el usuario note que ahorra tiempo, dinero y esfuerzo desde el primer día.",
  },
]

export function Focus() {
  return (
    <div className="mt-14 grid gap-[clamp(1.5rem,4vw,3.5rem)] md:grid-cols-3">
      {principles.map((p) => (
        <div key={p.name}>
          <h3 className="mb-2 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-none tracking-[-0.03em]">{p.name}</h3>
          <p className="mb-3 font-semibold">{p.sub}</p>
          <p className="text-pizarra">{p.text}</p>
        </div>
      ))}
    </div>
  )
}
