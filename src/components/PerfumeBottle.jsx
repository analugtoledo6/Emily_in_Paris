import { clamp, paletteAt, serif, skyColors } from './eveningPalette.js'
import { EiffelTower, Glow, LinearGradient } from './SceneParts.jsx'

const stars = [
  [-70, -30, 2],
  [-48, -70, 2.6],
  [72, -44, 2],
  [50, -86, 1.8],
  [84, 4, 1.8],
  [-88, 8, 1.6],
]

function doorGapAt(progress) {
  return progress < 50 ? 84 - progress * 1.56 : Math.max(0, 6 - (progress - 50) * .3)
}

function DoorLeaf({ gap, side }) {
  const edge = gap / 2
  const top = gap < 60 ? 78 : 70
  const leafWidth = (84 - gap) / 2
  const panelWidth = leafWidth - 13

  return (
    <g transform={`scale(${side} 1)`}>
      <path d={`M${edge} -${top}L42-62V78H${edge}z`} fill="#6d1534" />
      <path d={`M${edge} -${top}l3 0V78h-3z`} fill="#e7b858" />
      {leafWidth > 16 && (
        <path
          d={`M${edge + 7}-54h${panelWidth}v48h-${panelWidth}zM${edge + 7} 6h${panelWidth}v44h-${panelWidth}z`}
          fill="#8d2347"
          stroke="#4d0d24"
          strokeWidth="1.5"
        />
      )}
    </g>
  )
}

function Moon({ glow }) {
  return (
    <g transform="translate(4 -38) scale(1.05)">
      <circle r="74" fill={`url(#${glow})`} />
      <path d="M8-38a39 39 0 1 0 31 52a33 33 0 0 1-31-52z" fill="#fff6df" />
      <path d="M-20-22a34 34 0 0 0 6 52a39 39 0 0 1-6-52z" fill="#e9d6c3" opacity=".7" />
    </g>
  )
}

function BottleCap({ glass, gold }) {
  return (
    <>
      <rect x="-23" y="-158" width="46" height="34" fill={glass} />
      <rect x="-29" y="-164" width="58" height="13" rx="3" fill={gold} />
      <path d="M-33-164q-8-34 0-52q33-14 66 0q8 18 0 52z" fill={gold} />
      <path d="M-33-216q33-14 66 0q-33 13-66 0z" fill="#fff0c0" />
      <path d="M-18-208v43M0-206v42M18-208v43" stroke="#8d5f1c" strokeWidth="1.5" opacity=".5" />
    </>
  )
}

function BottleLabel() {
  return (
    <>
      <path d="M-60 36h120v54H-60z" fill="#3d1026" opacity=".22" transform="translate(3 4)" />
      <path d="M-60 36h120v54H-60z" fill="#fff9ef" />
      <path d="M-55.5 40.5h111v45h-111z" fill="none" stroke="#c79a45" strokeWidth="1.4" />
      <text y="62" textAnchor="middle" style={{ font: `700 20px ${serif}` }} fill="#7d1538">Dix-huit</text>
      <text y="79" textAnchor="middle" style={{ font: `italic 400 15px ${serif}` }} fill="#7d1538">heures</text>
    </>
  )
}

function PerfumeBottle({ id, progress, x, y, scale }) {
  const palette = paletteAt(progress)
  const doorGap = doorGapAt(progress)
  const moonlight = clamp((progress - 62) / 34, 0, 1)
  const glass = `url(#${id}-glass)`
  const gold = `url(#${id}-gold)`

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <LinearGradient id={`${id}-sky`} colors={skyColors(palette)} />
        <LinearGradient id={`${id}-gold`} colors={['#fbe7ad', '#e7b858', '#a06f22', '#dcae55']} horizontal />
        <LinearGradient id={`${id}-glass`} colors={['#ffffff', '#f4dcd2', '#b98f98', '#ecd2cb']} horizontal />
        <LinearGradient id={`${id}-room`} colors={['#fffdf0', '#ffe39a']} />
        <Glow id={`${id}-moon`} color="#f3d9ff" />
        <Glow id={`${id}-light`} color="#ffe39a" />
        <clipPath id={`${id}-circle`}><circle r="116" /></clipPath>
        <clipPath id={`${id}-doorway`}><path d="M-42 80V-36a42 42 0 0 1 84 0V80z" /></clipPath>
      </defs>

      <ellipse cx="14" cy="150" rx="122" ry="11" fill="#0b0812" opacity=".42" />
      <path d="M-60 108h120l14 32q-74 16-148 0z" fill={glass} />
      <path d="M-66 128q66 14 132 0l5 12q-71 16-142 0z" fill="#fff" opacity=".45" />
      <BottleCap glass={glass} gold={gold} />
      <circle r="132" fill={glass} />
      <circle r="131" fill="none" stroke="#fff" strokeWidth="2" opacity=".8" />
      <circle r="119" fill="#5a3c50" opacity=".55" />

      <g clipPath={`url(#${id}-circle)`}>
        <rect x="-120" y="-120" width="240" height="240" fill={`url(#${id}-sky)`} />
        <g fill="#fff" opacity={.32 * (1 - moonlight)}>
          <path d="M-118-30q18-20 40-10q14-16 34-2q18 0 20 12z" />
          <path d="M40-58q14-14 30-6q14-10 28 4q14 0 18 10z" />
        </g>
        <g opacity={moonlight}>
          <g fill="#fff">
            {stars.map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />)}
          </g>
          <Moon glow={`${id}-moon`} />
        </g>
        <EiffelTower x={74} y={112} scale={.42} fill={palette.roof} detail={palette.shadow} />
        <path d="M-120 74h22v-12h20v8h26v-16h18v14h70v-10h24v14h20v-8h40v60h-240z" fill={palette.roof} />
        <path d="M-120 92h30v-9h34v12h50v-8h52v10h34v-12h40v40h-240z" fill={palette.shadow} />
        <g opacity={1 - moonlight}>
          <circle r="100" fill={`url(#${id}-light)`} opacity={doorGap / 120} />
          <path d="M-49 80V-36a49 49 0 0 1 98 0V80z" fill="#fff4e6" />
          <g clipPath={`url(#${id}-doorway)`}>
            <rect x="-44" y="-84" width="88" height="170" fill={`url(#${id}-room)`} />
            <DoorLeaf gap={doorGap} side={1} />
            <DoorLeaf gap={doorGap} side={-1} />
          </g>
          <path d="M-42-36a42 42 0 0 1 84 0" fill="none" stroke="#c9a08c" strokeWidth="2" />
        </g>
        <path d="M-120 60a120 120 0 0 0 240 0v70h-240z" fill="#fff" opacity=".07" />
      </g>

      <path d="M-100-42a108 108 0 0 1 56-56q6 4 0 9a100 100 0 0 0-46 50q-7 4-10-3z" fill="#fff" opacity=".8" />
      <path d="M-106-14q-3 16 0 30" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".7" />
      <path d="M62 90a110 110 0 0 0 42-54" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".45" />
      <BottleLabel />
    </g>
  )
}

export default PerfumeBottle
