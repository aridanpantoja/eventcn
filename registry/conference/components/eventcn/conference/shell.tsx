import * as React from "react"
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google"
import Link from "next/link"

import { ModeToggle } from "@/registry/default/components/eventcn/mode-toggle"
import type { EventConfig } from "@/registry/default/lib/eventcn/types"
import { getLinkProps } from "@/registry/default/lib/eventcn/utils"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

import "./theme.css"

const display = Sofia_Sans_Extra_Condensed({
  subsets: ["latin", "latin-ext"],
  variable: "--font-conference-display",
})
const text = Sofia_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-conference-text",
})

const linkStyles =
  "inline-flex min-h-11 items-center rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"

function ConferenceShell({
  event,
  children,
}: {
  event: EventConfig
  children: React.ReactNode
}) {
  const base = event.basePath ?? ""
  const links = [
    { label: "Schedule", href: `${base}/schedule` },
    { label: "Speakers", href: `${base || "/"}#speakers` },
    { label: "Venue", href: `${base || "/"}#venue` },
  ]

  return (
    <div
      data-event-theme="conference"
      lang={event.locale}
      className={cn(
        display.variable,
        text.variable,
        "flex min-h-svh flex-col bg-background font-sans text-foreground"
      )}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-4"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 flex items-center gap-x-4 border-b bg-background px-5 py-2 md:px-10">
        <Link
          href={base || "/"}
          className={cn(
            linkStyles,
            "mr-auto event-display text-2xl whitespace-nowrap hover:no-underline md:text-3xl"
          )}
        >
          {event.name}
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-x-6 text-base font-medium">
            {links.map((link, index) => (
              <li
                key={link.href}
                className={cn(index > 0 && "hidden md:block")}
              >
                <Link href={link.href} className={linkStyles}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <ModeToggle label="Switch between light and dark" />
          {event.register && (
            <Button
              render={<a {...getLinkProps(event.register.href)} />}
              className="h-11 px-4 text-base"
            >
              {event.register.label}
            </Button>
          )}
        </div>
      </header>
      <main id="content" className="flex-1">
        {children}
      </main>
      <footer className="mt-24 border-t">
        <div className="flex flex-col gap-4 px-5 py-8 text-base md:flex-row md:items-center md:justify-between md:px-10">
          <p>
            {event.name}, {event.venue.city}
          </p>
          {event.contact && (
            <a href={event.contact.href} className={linkStyles}>
              {event.contact.label}
            </a>
          )}
        </div>
      </footer>
    </div>
  )
}

export { ConferenceShell }
