import "../globals.css"

import type { Metadata } from "next"

import { ThemeProvider } from "@/components/theme-provider"
import { fontVariables } from "@/lib/fonts"
import { cn } from "@/lib/utils"

export const metadata: Metadata = { robots: { index: false } }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("font-sans antialiased", fontVariables)}
    >
      <body>
        {/* The same storage key as the docs, so the theme follows them. */}
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
