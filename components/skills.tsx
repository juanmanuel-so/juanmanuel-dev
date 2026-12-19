const groups = [
  { name: "Frontend", skills: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { name: "Backend", skills: ["Node.js", "NestJS", "Prisma"] },
  { name: "Datos", skills: ["PostgreSQL", "SQL Server", "MongoDB", "TensorFlow"] },
  { name: "Herramientas", skills: ["Docker", "Git"] },
]

export function Skills() {
  return (
    <>
      <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
        {groups.map((group) => (
          <div key={group.name}>
            <h3 className="mb-3 font-medium text-pizarra">{group.name}</h3>
            <ul className="text-xl font-semibold leading-[1.7]">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-14 max-w-[46rem] border-t border-linea pt-8 text-[1.1875rem]">
        Aprendo rápido, propongo antes de que me pidan, y me siento cómodo liderando cuando el equipo lo necesita.
      </p>
    </>
  )
}
