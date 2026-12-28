import defaultMdxComponents from "fumadocs-ui/mdx"
import type { MDXComponents } from "mdx/types"

import { BlockPreview, BlockSource } from "@/components/site/block-preview"
import { InstallCommand } from "@/components/site/install-command"

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    BlockPreview,
    BlockSource,
    InstallCommand,
    ...components,
  } satisfies MDXComponents
}

export const useMDXComponents = getMDXComponents

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>
}
