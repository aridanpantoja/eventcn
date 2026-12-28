import "./site.css"

import type { Metadata } from "next"
import { RootProvider } from "fumadocs-ui/provider/next"

import { fontVariables } from "@/lib/fonts"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "eventcn, shadcn/ui blocks for event websites",
    template: "%s, eventcn",
  },
  description: site.description,
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("font-sans antialiased", fontVariables)}
    >
      <body className="flex min-h-screen flex-col">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  )
}
