import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock"

import { getAddCommand } from "@/lib/site"

export function InstallCommand({ name }: { name: string }) {
  return <DynamicCodeBlock lang="bash" code={getAddCommand(name)} />
}
