import * as React from "react"

import { EventSection } from "@/registry/default/components/eventcn/event-section"
import {
  getLabels,
  type EventLabels,
} from "@/registry/default/lib/eventcn/labels"
import type {
  EventLocale,
  EventQuestion,
} from "@/registry/default/lib/eventcn/types"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

function EventFaq({
  questions,
  locale = "en",
  labels: labelOverrides,
  title,
  ...props
}: Omit<React.ComponentProps<typeof EventSection>, "children" | "layout"> & {
  questions: EventQuestion[]
  locale?: EventLocale
  labels?: Partial<EventLabels>
}) {
  const labels = getLabels(locale, labelOverrides)

  return (
    <EventSection
      data-slot="event-faq"
      layout="split"
      title={title ?? labels.questions}
      {...props}
    >
      <Accordion multiple className="border-t">
        {questions.map((item, index) => (
          <AccordionItem
            key={item.question}
            value={String(index)}
            className="border-b"
          >
            <AccordionTrigger className="items-center gap-6 rounded-sm py-5 text-xl">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="max-w-prose pb-6 text-base leading-relaxed">
              <p>{item.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </EventSection>
  )
}

export { EventFaq }
