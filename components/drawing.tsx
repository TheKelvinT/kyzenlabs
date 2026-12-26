/** Width and height of each drawing's own canvas, so space is held before it loads. */
const SIZES = {
  'floor-found': [755, 599],
  'floor-serve': [755, 599],
  'floor-run': [755, 599],
  'floor-auto': [755, 599],
  'scene-malaysia': [1051, 764],
  'scene-singapore': [1051, 792],
  'step-talk': [601, 368],
  'step-draw': [601, 496],
  'step-build': [601, 630],
  'step-improve': [601, 524],
} as const

export type DrawingName = keyof typeof SIZES

/** These have thin lines on the open page background, which need a lighter colour at night. */
const HAS_NIGHT: DrawingName[] = ['step-draw', 'step-build', 'step-improve']

type Props = { name: DrawingName; alt: string; className?: string; style?: React.CSSProperties; eager?: boolean }

export function Drawing({ name, alt, className = '', style, eager }: Props) {
  const [width, height] = SIZES[name]
  const img = (
    <img
      src={`/drawings/${name}.svg`}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? undefined : 'lazy'}
      className={`drawing ${className}`.trim()}
      style={style}
    />
  )
  if (!HAS_NIGHT.includes(name)) return img
  return (
    <picture>
      <source media="(prefers-color-scheme: dark)" srcSet={`/drawings/${name}-night.svg`} />
      {img}
    </picture>
  )
}
