"use client"

import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react"

import { EventSection } from "@/registry/default/components/eventcn/event-section"
import {
  getLabels,
  type EventLabels,
} from "@/registry/default/lib/eventcn/labels"
import type {
  EventLocale,
  EventPhoto,
} from "@/registry/default/lib/eventcn/types"
import { getLinkProps, isExternal } from "@/registry/default/lib/eventcn/utils"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const ALL = "all"
const SWIPE_DISTANCE = 48

function EventGallery({
  photos,
  locale = "en",
  labels: labelOverrides,
  title,
  ...props
}: Omit<React.ComponentProps<typeof EventSection>, "children" | "layout"> & {
  photos: EventPhoto[]
  locale?: EventLocale
  labels?: Partial<EventLabels>
}) {
  const labels = getLabels(locale, labelOverrides)
  const albums = [...new Set(photos.map((photo) => photo.album))]
  const [album, setAlbum] = React.useState(ALL)
  const [isOpen, setIsOpen] = React.useState(false)
  const [index, setIndex] = React.useState(0)
  const swipeStart = React.useRef<number | null>(null)

  const visible =
    album === ALL ? photos : photos.filter((photo) => photo.album === album)
  const current = visible[index]

  function move(step: number) {
    setIndex((index + step + visible.length) % visible.length)
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const isRtl =
      getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1
    if (event.key === "ArrowRight") move(isRtl)
    else if (event.key === "ArrowLeft") move(-isRtl)
    else if (event.key === "Home") setIndex(0)
    else if (event.key === "End") setIndex(visible.length - 1)
    else return
    event.preventDefault()
  }

  function onPointerUp(event: React.PointerEvent) {
    if (swipeStart.current === null) return
    const distance = event.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(distance) >= SWIPE_DISTANCE) move(distance < 0 ? 1 : -1)
  }

  return (
    <EventSection
      data-slot="event-gallery"
      title={title ?? labels.gallery}
      {...props}
    >
      <div className="flex flex-col gap-6">
        {albums.length > 1 && (
          <ToggleGroup
            aria-label={labels.albums}
            deselectable={false}
            value={[album]}
            onValueChange={([value]) => {
              setAlbum(value ?? ALL)
              setIndex(0)
            }}
            variant="outline"
            className="w-auto flex-wrap"
          >
            {[ALL, ...albums].map((value) => (
              <ToggleGroupItem
                key={value}
                value={value}
                className="h-11 px-4 text-base aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                {value === ALL ? labels.all : value}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        )}

        <ul className="columns-2 gap-3 @3xl:columns-3 @3xl:gap-4">
          {visible.map((photo, position) => (
            <li key={photo.id} className="mb-3 break-inside-avoid @3xl:mb-4">
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={labels.openPhoto(photo.alt)}
                onClick={() => {
                  setIndex(position)
                  setIsOpen(true)
                }}
                className="group block w-full cursor-zoom-in overflow-hidden bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- Works in any React framework. */}
                <img
                  src={photo.src}
                  alt=""
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent
          showCloseButton={false}
          onKeyDown={onKeyDown}
          className="top-0 left-0 flex h-dvh max-h-none w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none bg-black p-0 text-base text-white ring-0 sm:max-w-none"
        >
          <DialogTitle className="sr-only">
            {title ?? labels.gallery}
          </DialogTitle>
          <div className="flex items-center justify-between p-3">
            <p aria-live="polite" className="px-2 tabular-nums">
              {labels.photoCount(index + 1, visible.length)}
              <span className="sr-only">: {current?.alt}</span>
            </p>
            <DialogClose
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-11 text-white hover:bg-white/15 hover:text-white dark:hover:bg-white/15"
                />
              }
            >
              <XIcon aria-hidden="true" />
              <span className="sr-only">{labels.close}</span>
            </DialogClose>
          </div>
          <div
            className="flex min-h-0 flex-1 touch-pan-y items-center justify-center select-none sm:px-20"
            onPointerDown={(event) => {
              swipeStart.current = event.clientX
            }}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              swipeStart.current = null
            }}
          >
            {current && (
              // eslint-disable-next-line @next/next/no-img-element -- Works in any React framework.
              <img
                key={current.id}
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                draggable={false}
                className="max-h-full w-auto max-w-full object-contain"
              />
            )}
          </div>
          <div className="flex items-center justify-between gap-4 p-3">
            <GalleryButton
              label={labels.previousPhoto}
              onClick={() => move(-1)}
            >
              <ChevronLeftIcon aria-hidden="true" className="rtl:rotate-180" />
            </GalleryButton>
            <div className="min-h-12 text-center text-pretty">
              {current?.caption && <p>{current.caption}</p>}
              {current?.credit && (
                <p className="text-sm text-white/75">
                  {labels.photoBy}{" "}
                  <a
                    {...getLinkProps(current.credit.href)}
                    className="rounded-sm underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-white"
                  >
                    {current.credit.label}
                    {isExternal(current.credit.href) && (
                      <span className="sr-only"> ({labels.opensInNewTab})</span>
                    )}
                  </a>
                </p>
              )}
            </div>
            <GalleryButton label={labels.nextPhoto} onClick={() => move(1)}>
              <ChevronRightIcon aria-hidden="true" className="rtl:rotate-180" />
            </GalleryButton>
          </div>
        </DialogContent>
      </Dialog>
    </EventSection>
  )
}

function GalleryButton({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onClick}
      className="size-11 shrink-0 text-white hover:bg-white/15 hover:text-white dark:hover:bg-white/15 [&_svg:not([class*='size-'])]:size-6"
    >
      {children}
      <span className="sr-only">{label}</span>
    </Button>
  )
}

export { EventGallery }
