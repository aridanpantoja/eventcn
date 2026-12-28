"use client"

import * as React from "react"
import { ExternalLinkIcon, MonitorIcon, SmartphoneIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function PreviewFrame({
  name,
  height,
}: {
  name: string
  height: number
}) {
  const [width, setWidth] = React.useState("desktop")
  const src = `/preview/${name}`

  return (
    <div className="not-prose my-6 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <ToggleGroup
          aria-label="Preview width"
          deselectable={false}
          value={[width]}
          onValueChange={([value]) => setWidth(value ?? "desktop")}
          variant="outline"
          spacing={0}
        >
          <ToggleGroupItem value="desktop" className="h-9 px-3">
            <MonitorIcon aria-hidden="true" />
            Desktop
          </ToggleGroupItem>
          <ToggleGroupItem value="phone" className="h-9 px-3">
            <SmartphoneIcon aria-hidden="true" />
            Phone
          </ToggleGroupItem>
        </ToggleGroup>
        <a
          href={src}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 items-center gap-2 rounded-md px-2 text-sm font-medium underline-offset-4 hover:underline"
        >
          Open preview
          <ExternalLinkIcon aria-hidden="true" className="size-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
      <iframe
        src={src}
        title={`Preview of ${name}`}
        loading="lazy"
        style={{ height }}
        className={cn(
          "w-full rounded-lg border bg-background",
          width === "phone" && "mx-auto max-w-[375px]"
        )}
      />
    </div>
  )
}
