import { clamp, mixColors, paletteAt, skyColors } from './eveningPalette.js'
import PerfumeBottle from './PerfumeBottle.jsx'
import { EiffelTower, Glow, House, Lavender, LinearGradient } from './SceneParts.jsx'

const stars = [
  [70, 90, 2.5],
  [180, 52, 1.8],
  [240, 130, 1.5],
  [340, 64, 2],
  [420, 120, 1.6],
  [520, 60, 2.5],
  [560, 190, 1.8],
  [40, 230, 2],
  [130, 170, 1.5],
  [390, 210, 1.4],
]

const houses = [
  { x: -14, width: 128, top: 500, seed: 1 },
  { x: 114, width: 100, top: 534, seed: 3 },
  { x: 214, width: 170, top: 556, seed: 2 },
  { x: 384, width: 96, top: 540, seed: 4 },
  { x: 480, width: 134, top: 512, seed: 0 },
]

const railings = Array.from({ length: 12 }, (_, index) => index * 50)

function Balcony({ palette }) {
  return (
    <>
      <rect y="672" width="600" height="88" fill={palette.shadow} opacity=".78" />
      <g stroke={mixColors(palette.wall, palette.shadow, .35)} strokeWidth="4.5" fill="none">
        {railings.map((x) => (
          <g key={x}>
            <path d={`M${x} 690v80M${x + 25} 690v80`} />
            <path d={`M${x + 25} 716c-22-18-22 16 0 14c22 2 22-32 0-14zM${x} 716c10-14 14-4 6 2`} />
          </g>
        ))}
      </g>
      <rect y="664" width="600" height="22" fill={mixColors(palette.wall, '#fff4e6', .3)} />
      <rect y="682" width="600" height="8" fill={palette.shadow} />
    </>
  )
}

function EveningScene({ progress }) {
  const palette = paletteAt(progress)
  const nightLight = clamp((progress - 20) / 45, .08, 1)
  const daylight = 1 - Math.min(1, progress / 45)
  const sunHeight = 330 + progress * 3
  const atNight = progress > 70

  return (
    <>
      <defs>
        <LinearGradient id="evening-sky" colors={skyColors(palette)} />
        <Glow id="evening-sun" color="#fff3c9" />
      </defs>
      <rect width="600" height="760" fill="url(#evening-sky)" />
      <circle cx="110" cy={sunHeight} r="190" fill="url(#evening-sun)" opacity={daylight} />
      <circle cx="110" cy={sunHeight} r="38" fill="#fff6dc" opacity={daylight} />
      <g fill="#fff" opacity={nightLight * .9}>
        {stars.map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />)}
      </g>
      <g fill={mixColors(palette.skyMiddle, '#ffffff', .35)} opacity={.65 - progress * .0045}>
        <path d="M330 170q22-26 56-14q22-26 54-6q34-8 44 20z" />
        <path d="M20 250q16-18 40-10q20-20 46-2q26-2 32 12z" />
        <path d="M430 300q20-18 46-8q24-16 46 0q26-2 34 8z" />
      </g>
      <path d="M0 560h40v-20h50v14h60v-30h40v24h210v-20h60v26h50v-16h90v200H0z" fill={mixColors(palette.roof, palette.skyMiddle, .55)} />
      <EiffelTower
        x={486}
        y={610}
        scale={1.18}
        fill={mixColors(palette.roof, palette.skyMiddle, .18)}
        detail={mixColors(palette.shadow, palette.roof, .4)}
      />
      {houses.map((house) => <House key={house.x} {...house} palette={palette} light={nightLight} />)}
      <Balcony palette={palette} />
      <Lavender x={52} y={668} scale={1.15} atNight={atNight} />
      <Lavender x={556} y={668} scale={1} atNight={atNight} />
      <path d="M14 632h76l-10 44H24zM524 636h64l-8 40h-48z" fill="#8d2347" />
      <path d="M62 632h28l-10 44H64zM566 636h22l-8 40h-14z" fill="#5c0f2a" />
      <PerfumeBottle id="evening-bottle" progress={progress} x={300} y={490} scale={1.18} />
    </>
  )
}

export default EveningScene
