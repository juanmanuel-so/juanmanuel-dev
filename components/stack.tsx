const stack = [
  { name: "Next.js", reason: "Mi elección principal para un frontend robusto y escalable." },
  { name: "PostgreSQL", reason: "Una base de datos relacional en la que confío." },
  { name: "Prisma", reason: "Mi ORM favorito: fácil de entender y muy potente." },
  { name: "Tailwind CSS", reason: "La librería que me hace disfrutar el frontend." },
  { name: "Claude", reason: "Mi agente de IA favorito y mi ayudante para programar." },
]

export function Stack() {
  return (
    <ul className="border-t border-linea">
      {stack.map((tool) => (
        <li
          key={tool.name}
          className="grid gap-1 border-b border-linea py-6 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-6"
        >
          <strong className="text-xl tracking-[-0.01em]">{tool.name}</strong>
          <p className="max-w-[40ch] text-pizarra">{tool.reason}</p>
        </li>
      ))}
    </ul>
  )
}
