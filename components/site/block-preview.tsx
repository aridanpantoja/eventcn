import { readFile } from "node:fs/promises"
import path from "node:path"
import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc"

import { PreviewFrame } from "@/components/site/preview-frame"

export function BlockPreview({
  name,
  height = 640,
}: {
  name: string
  height?: number
}) {
  return <PreviewFrame name={name} height={height} />
}

/** The block's file, as the CLI writes it. */
export async function BlockSource({ name }: { name: string }) {
  const code = await readFile(
    path.join(process.cwd(), `registry/default/components/eventcn/${name}.tsx`),
    "utf8"
  )
  return (
    <ServerCodeBlock
      lang="tsx"
      code={code.replace(/@\/registry\/default\//g, "@/").trim()}
      codeblock={{ title: `components/eventcn/${name}.tsx` }}
    />
  )
}
