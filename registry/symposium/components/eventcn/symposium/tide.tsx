const WIDTH = 1600
const HEIGHT = 900
const LINES = 26

/** Tide lines: calm on the left, where the text is, and rising to the right. */
function getLine(index: number) {
  const depth = index / (LINES - 1)
  const points: string[] = []
  for (let step = 0; step <= 64; step++) {
    const x = step / 64
    const swell = Math.exp(-(((x - 0.74) / 0.2) ** 2))
    const ripple =
      Math.sin(x * 9 + depth * 3.2) * 10 + Math.sin(x * 21 - depth * 5) * 4
    const y =
      HEIGHT * (0.5 + depth * 0.5) -
      swell * 470 * (1 - depth) ** 1.35 +
      ripple * (0.4 + swell)
    points.push(`${(x * WIDTH).toFixed(1)} ${y.toFixed(1)}`)
  }
  return `M${points.join("L")}`
}

const lines = Array.from({ length: LINES }, (_, index) => getLine(index))

function Tide() {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMaxYMid slice"
      className="symposium-tide size-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {lines.map((line, index) => (
        <path
          key={index}
          d={line}
          pathLength={1}
          opacity={0.25 + 0.5 * (1 - index / LINES)}
          style={{ "--line": index } as React.CSSProperties}
        />
      ))}
    </svg>
  )
}

export { Tide }
