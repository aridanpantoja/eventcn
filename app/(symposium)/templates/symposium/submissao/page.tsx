import type { Metadata } from "next"

import { SymposiumSubmission } from "@/registry/symposium/components/eventcn/symposium/pages"
import { event } from "@/registry/symposium/lib/event.config"

export const metadata: Metadata = {
  title: event.name,
  description: event.description,
}

export default function Page() {
  return (
    <SymposiumSubmission
      event={{ ...event, basePath: "/templates/symposium" }}
    />
  )
}
