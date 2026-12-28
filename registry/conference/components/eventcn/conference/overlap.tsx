/** Two tracks that slide in and overlap: the name of the event, drawn. */
function Overlap() {
  return (
    <svg
      viewBox="0 0 1000 680"
      preserveAspectRatio="xMaxYMid meet"
      className="conference-overlap absolute right-0 bottom-[45%] h-[28%] w-full md:top-0 md:bottom-auto md:h-[72%] md:w-[60%]"
    >
      <circle
        cx="350"
        cy="340"
        r="310"
        style={{ "--from": "-20%" } as React.CSSProperties}
      />
      <circle
        cx="670"
        cy="340"
        r="310"
        style={{ "--from": "25%" } as React.CSSProperties}
      />
      <path d="M510 74.5A310 310 0 0 1 510 605.5A310 310 0 0 1 510 74.5Z" />
    </svg>
  )
}

export { Overlap }
