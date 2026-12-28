import "../globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { event } from "@/registry/conference/lib/event.config"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={event.locale} suppressHydrationWarning className="antialiased">
      <body>
        <ThemeProvider defaultTheme="dark" storageKey="eventcn-conference">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
