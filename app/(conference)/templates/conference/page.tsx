import type { Metadata } from "next"

import { ConferenceHome } from "@/registry/conference/components/eventcn/conference/pages"
import { event } from "@/registry/conference/lib/event.config"

export const metadata: Metadata = {
  title: event.name,
  description: event.description,
}

export default function Page() {
  return (
    <ConferenceHome event={{ ...event, basePath: "/templates/conference" }} />
  )
}
