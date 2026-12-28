import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * The frame every block shares. `split` keeps the title beside the content on
 * wide screens; `stack` puts it above.
 */
function EventSection({
  title,
  description,
  layout = "stack",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  layout?: "stack" | "split"
}) {
  const id = React.useId()

  return (
    <section
      data-slot="event-section"
      data-layout={layout}
      aria-labelledby={title ? id : undefined}
      className={cn("@container w-full scroll-mt-20", className)}
      {...props}
    >
      <div
        className={cn(
          "grid gap-8 @3xl:gap-10",
          layout === "split" &&
            "@3xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] @3xl:gap-16"
        )}
      >
        {title && (
          <header
            className={cn(
              "flex flex-col gap-3",
              layout === "split" && "@3xl:sticky @3xl:top-24 @3xl:self-start"
            )}
          >
            <h2
              id={id}
              className="event-display text-4xl text-balance @3xl:text-5xl"
            >
              {title}
            </h2>
            {description && (
              <p className="max-w-prose text-base text-pretty text-muted-foreground">
                {description}
              </p>
            )}
          </header>
        )}
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}

export { EventSection }
