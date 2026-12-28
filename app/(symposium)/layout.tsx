import "../globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { event } from "@/registry/symposium/lib/event.config"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={event.locale} suppressHydrationWarning className="antialiased">
      <body>
        <ThemeProvider defaultTheme="light" storageKey="eventcn-symposium">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
