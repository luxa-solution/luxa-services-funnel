import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type SectionWrapperProps = {
  children: ReactNode
  className?: string
}

export function SectionWrapper({ children, className }: SectionWrapperProps) {
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-6 py-16", className)}>
      {children}
    </section>
  )
}
