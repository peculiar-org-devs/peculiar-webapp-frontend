import { useId } from 'react'

type TextRibbonProps = {
  /** SVG path data for each strand, in `viewBox` coordinates (traced from Figma). */
  strands: Array<string>
  /** Size of the Figma area the strands were traced from, e.g. "0 0 1715 625". */
  viewBox: string
  /** Band colour, as a Tailwind stroke class (e.g. "stroke-pastel-pink"). */
  bandClassName: string
  /** Text colour, as a Tailwind fill class (e.g. "fill-ink"). */
  textClassName: string
  text?: string
  bandWidth?: number
  fontSize?: number
  /** How the drawing is cropped when the container's aspect ratio differs. */
  preserveAspectRatio?: string
  className?: string
}

/**
 * Decorative "Plan it • Hype it • Party" ribbon: wide curvy bands with text running along them.
 * Purely visual (aria-hidden); place it inside a `relative` container, behind the content.
 */
export default function TextRibbon({
  strands,
  viewBox,
  bandClassName,
  textClassName,
  text = 'Plan it • Hype it • Party • ',
  bandWidth = 62,
  fontSize = 22,
  preserveAspectRatio = 'xMidYMid slice',
  className = '',
}: TextRibbonProps) {
  // useId() can contain characters like ':' — keep it safe for url(#...) references
  const id = `ribbon-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const label = text.repeat(30)
  return (
    <svg
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
    >
      {strands.map((d, i) => (
        <g key={i}>
          <path id={`${id}-strand-${i}`} d={d} fill="none" strokeWidth={bandWidth} className={bandClassName} />
          <text className={`font-medium tracking-wide ${textClassName}`} style={{ fontSize }}>
            <textPath href={`#${id}-strand-${i}`} dominantBaseline="middle">
              {label}
            </textPath>
          </text>
        </g>
      ))}
    </svg>
  )
}
