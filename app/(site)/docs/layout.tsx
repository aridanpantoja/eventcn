import { DocsLayout } from "fumadocs-ui/layouts/docs"

import { site } from "@/lib/site"
import { source } from "@/lib/source"

export default function Layout({ children }: LayoutProps<"/docs">) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      nav={{
        title: (
          <span className="text-lg font-bold tracking-tight">{site.name}</span>
        ),
      }}
      githubUrl={site.github}
    >
      {children}
    </DocsLayout>
  )
}
