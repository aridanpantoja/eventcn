import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { cn } from "@/lib/utils"
import { examples } from "@/examples"
import { blocks } from "@/registry/items.mts"

export const dynamicParams = false

export function generateStaticParams() {
  return blocks.map(({ name }) => ({ name }))
}

export async function generateMetadata(
  props: PageProps<"/preview/[name]">
): Promise<Metadata> {
  const { name } = await props.params
  return { title: blocks.find((block) => block.name === name)?.title }
}

export default async function Page(props: PageProps<"/preview/[name]">) {
  const { name } = await props.params
  const example = examples[name]
  if (!example) notFound()

  return (
    <main className={cn(name !== "event-hero" && "px-4 py-10 sm:px-8")}>
      {example}
    </main>
  )
}
