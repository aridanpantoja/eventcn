import type { Metadata } from "next"

import { ConferenceSchedule } from "@/registry/conference/components/eventcn/conference/pages"
import { event } from "@/registry/conference/lib/event.config"

export const metadata: Metadata = {
  title: `Schedule, ${event.name}`,
  description: event.description,
}

export default function Page() {
  return <ConferenceSchedule event={event} />
}
