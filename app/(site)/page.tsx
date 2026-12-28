import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { getAddCommand, site } from "@/lib/site"
import conferencePoster from "@/public/posters/conference.webp"
import symposiumPoster from "@/public/posters/symposium.webp"
import { EventAgenda } from "@/registry/default/components/eventcn/event-agenda"
import { event } from "@/registry/conference/lib/event.config"
import { blocks, templates } from "@/registry/items.mts"

const posters = {
  "template-symposium": symposiumPoster,
  "template-conference": conferencePoster,
} as Record<string, typeof symposiumPoster>

const linkStyles =
  "inline-flex min-h-11 items-center rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"

export default function Page() {
  return (
    <>
      <header className="flex items-center gap-6 px-5 py-2 md:px-10">
        <Link
          href="/"
          className={`${linkStyles} mr-auto text-lg font-bold tracking-tight`}
        >
          {site.name}
        </Link>
        <nav aria-label="Main" className="flex gap-6">
          <Link href="/docs" className={linkStyles}>
            Docs
          </Link>
          <a href={site.github} className={linkStyles}>
            GitHub
          </a>
        </nav>
      </header>

      <main className="flex flex-col gap-28 pb-28 md:gap-40">
        <div className="flex flex-col gap-12 px-5 pt-12 md:gap-16 md:px-10 md:pt-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-end">
            <h1 className="max-w-[13ch] event-display text-6xl text-balance md:text-8xl">
              shadcn/ui blocks for event websites
            </h1>
            <div className="flex min-w-0 flex-col gap-5">
              <p className="max-w-prose text-lg text-pretty">
                {blocks.length} blocks and {templates.length} templates for
                conferences, symposiums and meetups. The CLI copies the code
                into your project. Free and open source.
              </p>
              <DynamicCodeBlock
                lang="bash"
                code={getAddCommand("event-agenda")}
              />
              <Button
                render={<Link href="/docs" />}
                className="h-12 self-start px-5 text-base"
              >
                Read the docs
              </Button>
            </div>
          </div>

          <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
            {templates.map((template, index) => (
              <li key={template.name}>
                <Link
                  href={`/templates/${template.name.replace("template-", "")}`}
                  className="group flex flex-col gap-4 rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring"
                >
                  <span className="block aspect-4/5 overflow-hidden">
                    <Image
                      src={posters[template.name]}
                      alt=""
                      preload={index === 0}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="text-2xl font-semibold underline-offset-4 group-hover:underline">
                      {template.title}
                    </span>
                    <span className="max-w-prose text-base text-muted-foreground">
                      {template.description}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="px-5 md:px-10">
          <EventAgenda
            title="An agenda people can use"
            description="Save two talks at the same time and it tells you. Search, filter, switch to your time zone and export to your calendar."
            name={event.name}
            sessions={event.sessions}
            speakers={event.speakers}
            tracks={event.tracks}
            timeZone={event.timeZone}
            storageKey="home"
          />
        </div>

        <section
          aria-labelledby="blocks"
          className="grid gap-8 px-5 md:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16"
        >
          <h2
            id="blocks"
            className="event-display text-4xl md:text-5xl lg:sticky lg:top-10 lg:self-start"
          >
            Blocks
          </h2>
          <ul className="flex flex-col border-t">
            {blocks.map((block) => (
              <li key={block.name}>
                <Link
                  href={`/docs/blocks/${block.name}`}
                  className="grid gap-x-8 gap-y-1 border-b py-5 outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset sm:grid-cols-[12rem_minmax(0,1fr)] sm:px-3"
                >
                  <span className="text-xl font-semibold">{block.title}</span>
                  <span className="text-base text-muted-foreground">
                    {block.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="flex flex-col gap-1 border-t px-5 py-8 md:flex-row md:justify-between md:px-10">
        <p>
          Made by{" "}
          <a href="https://aridan.dev" className="underline underline-offset-4">
            Aridan Pantoja
          </a>
          , after building the website of a computing symposium in 2023.
        </p>
        <p>MIT License</p>
      </footer>
    </>
  )
}
