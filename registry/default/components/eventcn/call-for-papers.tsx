"use client"

import * as React from "react"

import { EventSection } from "@/registry/default/components/eventcn/event-section"
import { useNow } from "@/registry/default/hooks/eventcn/use-now"
import {
  getLabels,
  type EventLabels,
} from "@/registry/default/lib/eventcn/labels"
import type {
  EventLink,
  EventLocale,
  EventSubmissionType,
} from "@/registry/default/lib/eventcn/types"
import {
  formatDate,
  getLinkProps,
  isExternal,
} from "@/registry/default/lib/eventcn/utils"
import { Button } from "@/components/ui/button"

function CallForPapers({
  description,
  deadline,
  timeZone,
  href,
  topics,
  types,
  resources = [],
  locale = "en",
  labels: labelOverrides,
  title,
  ...props
}: Omit<React.ComponentProps<typeof EventSection>, "children" | "layout"> & {
  deadline: string
  timeZone: string
  /** Your submission form or system. Hidden once the deadline passes. */
  href: string
  topics: string[]
  types: EventSubmissionType[]
  /** Templates, rules, ethics guidelines. */
  resources?: EventLink[]
  locale?: EventLocale
  labels?: Partial<EventLabels>
}) {
  const labels = getLabels(locale, labelOverrides)
  const now = useNow(60_000)
  const isClosed = now !== null && now >= Date.parse(deadline)
  const date = formatDate(deadline, timeZone, locale)

  return (
    <EventSection
      data-slot="call-for-papers"
      data-state={isClosed ? "closed" : "open"}
      layout="split"
      title={title ?? labels.callForPapers}
      description={description}
      {...props}
    >
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4 bg-secondary p-6 text-secondary-foreground @xl:flex-row @xl:items-center @xl:justify-between">
          <p className="text-xl font-medium text-balance">
            {isClosed
              ? labels.submissionsClosed(date)
              : labels.submissionsOpenUntil(date)}
          </p>
          {!isClosed && (
            <Button
              render={<a {...getLinkProps(href)} />}
              className="h-12 px-5 text-base"
            >
              {labels.submit}
            </Button>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-2xl font-semibold">{labels.submissionTypes}</h3>
          <dl className="flex flex-col border-t">
            {types.map((type) => (
              <div
                key={type.title}
                className="grid gap-x-8 gap-y-1 border-b py-5 @xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
              >
                <dt className="text-lg font-medium">{type.title}</dt>
                <dd className="flex flex-col gap-1 text-base">
                  <span>{type.description}</span>
                  {type.length && (
                    <span className="text-muted-foreground">{type.length}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-2xl font-semibold">{labels.topics}</h3>
          <ul className="list-disc columns-1 gap-10 pl-5 text-lg marker:text-primary @xl:columns-2">
            {topics.map((topic) => (
              <li key={topic} className="break-inside-avoid pb-2">
                {topic}
              </li>
            ))}
          </ul>
        </div>

        {resources.length > 0 && (
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-semibold">{labels.resources}</h3>
            <ul className="flex flex-wrap gap-x-8">
              {resources.map((resource) => (
                <li key={resource.label}>
                  <a
                    {...getLinkProps(resource.href)}
                    className="inline-flex min-h-11 items-center rounded-sm text-lg underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {resource.label}
                    {isExternal(resource.href) && (
                      <span className="sr-only"> ({labels.opensInNewTab})</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </EventSection>
  )
}

export { CallForPapers }
