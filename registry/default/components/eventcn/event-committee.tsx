import * as React from "react"

import { EventSection } from "@/registry/default/components/eventcn/event-section"
import {
  getLabels,
  type EventLabels,
} from "@/registry/default/lib/eventcn/labels"
import type {
  EventCommitteeGroup,
  EventLocale,
} from "@/registry/default/lib/eventcn/types"
import { getLinkProps, isExternal } from "@/registry/default/lib/eventcn/utils"

function EventCommittee({
  groups,
  locale = "en",
  labels: labelOverrides,
  title,
  ...props
}: Omit<React.ComponentProps<typeof EventSection>, "children" | "layout"> & {
  groups: EventCommitteeGroup[]
  locale?: EventLocale
  labels?: Partial<EventLabels>
}) {
  const labels = getLabels(locale, labelOverrides)

  return (
    <EventSection
      data-slot="event-committee"
      layout="split"
      title={title ?? labels.committee}
      {...props}
    >
      <div className="flex flex-col gap-12">
        {groups.map((group) => (
          <div key={group.title} className="flex flex-col gap-4">
            <h3 className="text-2xl font-semibold">{group.title}</h3>
            <ul className="grid gap-x-10 border-t @xl:grid-cols-2">
              {group.members.map((member) => (
                <li
                  key={member.name}
                  className="flex flex-col border-b py-4 text-base"
                >
                  {member.href ? (
                    <a
                      {...getLinkProps(member.href)}
                      className="self-start rounded-sm text-lg font-medium underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      {member.name}
                      {isExternal(member.href) && (
                        <span className="sr-only">
                          {" "}
                          ({labels.opensInNewTab})
                        </span>
                      )}
                    </a>
                  ) : (
                    <span className="text-lg font-medium">{member.name}</span>
                  )}
                  {(member.role || member.affiliation) && (
                    <span className="text-muted-foreground">
                      {[member.role, member.affiliation]
                        .filter(Boolean)
                        .join(", ")}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </EventSection>
  )
}

export { EventCommittee }
