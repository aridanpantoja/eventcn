import * as React from "react"
import { Gloock, Libre_Franklin } from "next/font/google"
import Link from "next/link"

import { ModeToggle } from "@/registry/default/components/eventcn/mode-toggle"
import type { EventConfig } from "@/registry/default/lib/eventcn/types"
import { cn } from "@/lib/utils"

import "./theme.css"

const display = Gloock({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-symposium-display",
})
const text = Libre_Franklin({
  subsets: ["latin", "latin-ext"],
  variable: "--font-symposium-text",
})

const pages = [
  { label: "Programação", path: "/programacao" },
  { label: "Submissão", path: "/submissao" },
  { label: "Edições", path: "/edicoes" },
]

const linkStyles =
  "inline-flex min-h-11 items-center rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"

function SymposiumShell({
  event,
  children,
}: {
  event: EventConfig
  children: React.ReactNode
}) {
  const base = event.basePath ?? ""

  return (
    <div
      data-event-theme="symposium"
      lang={event.locale}
      className={cn(
        display.variable,
        text.variable,
        "flex min-h-svh flex-col bg-background font-sans text-foreground"
      )}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-4"
      >
        Pular para o conteúdo
      </a>
      <header className="flex flex-wrap items-center justify-between gap-x-6 px-5 py-2 md:px-10 md:py-4">
        <Link
          href={base || "/"}
          className={cn(
            linkStyles,
            "event-display text-2xl hover:no-underline"
          )}
        >
          {event.name}
        </Link>
        <nav
          aria-label="Principal"
          className="order-last w-full md:order-none md:ml-auto md:w-auto"
        >
          <ul className="flex flex-wrap gap-x-5 text-base font-medium">
            {pages.map((page) => (
              <li key={page.path}>
                <Link href={`${base}${page.path}`} className={linkStyles}>
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ModeToggle label="Alternar tema claro e escuro" />
      </header>
      <main id="conteudo" className="flex-1">
        {children}
      </main>
      <footer className="mt-24 bg-primary text-primary-foreground">
        <div className="flex flex-col gap-10 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-10 md:py-16">
          <p className="event-display text-5xl md:text-7xl">{event.name}</p>
          <div className="flex flex-col text-base md:items-end">
            <p>
              {event.venue.name}, {event.venue.city}
            </p>
            {event.contact && (
              <a href={event.contact.href} className={linkStyles}>
                {event.contact.label}
              </a>
            )}
          </div>
        </div>
      </footer>
    </div>
  )
}

/** The space every section of the site shares. */
function SymposiumSections({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-24 px-5 pt-16 md:gap-36 md:px-10 md:pt-24">
      {children}
    </div>
  )
}

export { SymposiumSections, SymposiumShell }
