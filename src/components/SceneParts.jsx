import { mixColors } from './eveningPalette.js'

const groundLevel = 700
const windowWidth = 34
const windowRows = [0, 1, 2, 3]
const stemAngles = [-26, -15, -5, 6, 16, 27]
const flowers = [0, 1, 2, 3, 4, 5, 6]

export function LinearGradient({ id, colors, horizontal = false }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={horizontal ? 1 : 0} y2={horizontal ? 0 : 1}>
      {colors.map((color, index) => <stop key={color} offset={index / (colors.length - 1)} stopColor={color} />)}
    </linearGradient>
  )
}

export function Glow({ id, color }) {
  return (
    <radialGradient id={id}>
      <stop offset="0" stopColor={color} stopOpacity=".85" />
      <stop offset="1" stopColor={color} stopOpacity="0" />
    </radialGradient>
  )
}

export function EiffelTower({ x, y, scale, fill, detail }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path fill={fill} fillRule="evenodd" d="M-1.5-322h3v22h2l4 78q5 62 19 112q13 52 34 110h-27q-10-46-33.5-46t-33.5 46h-27q21-58 34-110q14-50 19-112l4-78h2zM-10-118h20l9 46q-19-9-38 0z" />
      <path d="M-9-222h18v6H-9zM-24-126h48v8h-48zM-41-66h82v8h-82z" fill={detail} />
      <path d="M-6-212l14 24l-18 24l22 34M6-212l-14 24l18 24l-22 34M-20-114l-14 44M20-114l14 44M-36-56l-6 50M36-56l6 50" stroke={detail} strokeWidth="1.6" fill="none" />
    </g>
  )
}

function HouseWindow({ x, y, height, isAttic, light, palette, trim }) {
  const frame = `M${x - 9} ${y + height + 2}v-${height - 4}q9-11 18 0v${height - 4}z`
  const glass = `M${x - 6} ${y + height}v-${height - 6}q6-7 12 0v${height - 6}z`
  const base = y + height
  const railTop = base - 8

  return (
    <>
      <path d={frame} fill={isAttic ? palette.wall : mixColors(palette.wall, '#fff4e6', .3)} />
      <path d={glass} fill={palette.shadow} />
      <path d={glass} fill="#ffcf73" opacity={light} />
      <path d={`M${x} ${y + 3}v${height - 3}M${x - 6} ${y + height * .55}h12`} stroke={trim} strokeWidth="1" />
      {!isAttic && (
        <path
          d={`M${x - 11} ${base}h22M${x - 11} ${railTop}h22M${x - 8} ${railTop}v8M${x - 3} ${railTop}v8M${x + 3} ${railTop}v8M${x + 8} ${railTop}v8`}
          stroke={palette.shadow}
          strokeWidth="1.2"
        />
      )}
    </>
  )
}

export function House({ x, width, top, palette, light, seed }) {
  const trim = mixColors(palette.wall, palette.shadow, .45)
  const facadeTop = top + 46
  const facadeHeight = groundLevel - top
  const chimney = x + width * .2
  const columnCount = Math.floor(width / windowWidth)
  const columnWidth = width / columnCount
  const columns = Array.from({ length: columnCount }, (_, column) => column)

  return (
    <>
      <path d={`M${x} ${facadeTop}q3-38 16-46h${width - 32}q13 8 16 46z`} fill={palette.roof} />
      <path d={`M${x + width * .6} ${top}h${width * .4 - 16}q13 8 16 46h-${width * .4 - 6}z`} fill={palette.shadow} opacity=".35" />
      <rect x={chimney} y={top - 24} width="15" height="26" fill={trim} />
      <path d={`M${chimney + 2} ${top - 24}v-7h4v7zM${chimney + 9} ${top - 24}v-7h4v7z`} fill={palette.roof} />
      <rect x={x} y={facadeTop} width={width} height={facadeHeight} fill={palette.wall} />
      <rect x={x + width * .72} y={facadeTop} width={width * .28} height={facadeHeight} fill={trim} opacity=".45" />
      <rect x={x - 3} y={top + 43} width={width + 6} height="6" fill={mixColors(palette.wall, '#fff4e6', .35)} />
      {columns.map((column) => windowRows.map((row) => {
        const isAttic = row === 0
        const isLit = (column * 7 + row * 3 + seed) % 5 < 3
        return (
          <HouseWindow
            key={`${column}-${row}`}
            x={x + columnWidth * (column + .5)}
            y={isAttic ? top + 14 : top + 22 + row * 50}
            height={isAttic ? 20 : 28}
            isAttic={isAttic}
            light={isLit ? light : 0}
            palette={palette}
            trim={trim}
          />
        )
      }))}
    </>
  )
}

export function Lavender({ x, y, scale, atNight = false }) {
  const stemColor = atNight ? '#3f5a4b' : '#6f8f6c'
  const flowerColors = atNight ? ['#483a6b', '#5a4a80'] : ['#8a75a8', '#a58cc8']

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {stemAngles.map((angle, stem) => {
        const height = 78 + (stem * 13) % 22
        return (
          <g key={angle} transform={`rotate(${angle * .7})`}>
            <path d={`M0 0V-${height}`} stroke={stemColor} strokeWidth="2" />
            {flowers.map((flower) => (
              <ellipse key={flower} cx={flower % 2 ? 3 : -3} cy={flower * 6 - height} rx="4" ry="5" fill={flowerColors[flower % 2]} />
            ))}
          </g>
        )
      })}
    </g>
  )
}
