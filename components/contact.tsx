const contacts = [
  { name: "LinkedIn", handle: "Juan Manuel Sandoval Olavarría", href: "https://www.linkedin.com/in/juanmanuelso" },
  { name: "GitHub", handle: "@juanmanuel-so", href: "https://github.com/juanmanuel-so" },
]

export function Contact() {
  return (
    <div className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
      {contacts.map((contact) => (
        <a
          key={contact.name}
          href={contact.href}
          target="_blank"
          rel="noopener noreferrer"
          className="border-b-[3px] border-azul pb-1 text-[clamp(1.375rem,2.6vw,2rem)] font-bold tracking-[-0.02em] hover:text-azul"
        >
          {contact.name}
          <small className="mt-1.5 block text-[0.9375rem] font-normal tracking-normal text-pizarra">{contact.handle}</small>
        </a>
      ))}
    </div>
  )
}
