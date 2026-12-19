import { cn } from "@/lib/utils"

export const wrap = "mx-auto w-[min(72rem,100%-3rem)]"

export function Section({ id, className, children }: { id: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn("border-t border-linea py-[clamp(5rem,12vw,9rem)]", className)}>
      <div className={wrap}>{children}</div>
    </section>
  )
}

export function Heading({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <h2 className={cn("mb-6 text-[clamp(2.25rem,4.6vw,3.75rem)] font-extrabold leading-none tracking-[-0.03em] text-balance", className)}>
      {children}
    </h2>
  )
}

export function Lead({ className, children }: { className?: string; children: React.ReactNode }) {
  return <p className={cn("max-w-[34rem] text-[1.1875rem] leading-relaxed text-pizarra", className)}>{children}</p>
}

/** Two columns: a narrow heading column and a wider content column. */
export const twoCols = "grid items-start gap-[clamp(2rem,6vw,6rem)] md:grid-cols-[5fr_7fr]"
