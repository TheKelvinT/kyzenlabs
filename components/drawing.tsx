/** Width and height of each drawing's own canvas, so space is held before it loads. */
const SIZES = {
  'floor-found': [755, 599],
  'floor-serve': [755, 599],
  'floor-run': [755, 599],
  'floor-auto': [755, 599],
  'floor-design': [755, 599],
  'floor-booking': [755, 599],
  'floor-chat': [755, 599],
  'scene-malaysia': [1051, 764],
  'scene-singapore': [1051, 792],
  'step-talk': [601, 368],
  'step-draw': [601, 496],
  'step-build': [601, 630],
  'step-improve': [601, 540],
} as const

export type DrawingName = keyof typeof SIZES

/** Browsers keep drawings for hours. Raise this when one changes, so people get the new one at once. */
export const DRAWINGS = '?v=2'

/** These have thin lines on the open page background, which need a lighter colour at night. */
const HAS_NIGHT: DrawingName[] = ['step-draw', 'step-build', 'step-improve']

type Props = { name: DrawingName; alt: string; className?: string; style?: React.CSSProperties; eager?: boolean }

export function Drawing({ name, alt, className = '', style, eager }: Props) {
  const [width, height] = SIZES[name]
  const img = (file: string, theme = '', lazy = !eager) => (
    <img
      src={`/drawings/${file}.svg${DRAWINGS}`}
      alt={alt}
      width={width}
      height={height}
      loading={lazy ? 'lazy' : undefined}
      className={`drawing ${className} ${theme}`.trim().replace(/ +/g, ' ')}
      style={style}
    />
  )
  if (!HAS_NIGHT.includes(name)) return img(name)
  return (
    <>
      {img(name, 'day')}
      {/* Lazy, so it only downloads when it's shown. */}
      {img(`${name}-night`, 'night', true)}
    </>
  )
}
