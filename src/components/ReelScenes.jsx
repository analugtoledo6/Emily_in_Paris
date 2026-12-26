import { paletteAt, serif, skyColors } from './eveningPalette.js'
import PerfumeBottle from './PerfumeBottle.jsx'
import { EiffelTower, Glow, House, Lavender, LinearGradient } from './SceneParts.jsx'
import WalkingWoman from './WalkingWoman.jsx'

const afternoon = paletteAt(0)
const dusk = paletteAt(32)
const night = paletteAt(100)

const duskHouses = [
  { x: 20, width: 130, top: 470, seed: 1 },
  { x: 150, width: 120, top: 520, seed: 2 },
  { x: 270, width: 120, top: 550, seed: 4 },
  { x: 390, width: 110, top: 500, seed: 3 },
]

const nightHouses = [
  { x: 0, width: 130, top: 520, seed: 1 },
  { x: 130, width: 120, top: 550, seed: 3 },
  { x: 250, width: 110, top: 560, seed: 2 },
  { x: 360, width: 120, top: 545, seed: 4 },
  { x: 480, width: 130, top: 515, seed: 0 },
]

const nightStars = [
  [40, 60, 2],
  [92, 36, 1.3],
  [210, 44, 2],
  [236, 120, 1.5],
  [30, 150, 1.5],
  [180, 82, 1.2],
]

const pearls = Array.from({ length: 13 }, (_, index) => ({
  x: 28 + index * 4.6,
  y: 381 + Math.sin(index / 12 * Math.PI) * 8,
}))

const brickRows = Array.from({ length: 10 }, (_, index) => ({
  y: 30 + index * 40,
  left: index % 2 ? 30 : 58,
  right: index % 2 ? 240 : 214,
}))

const doorPanels = [74, 146]

export function OpenDoorScene() {
  return (
    <>
      <defs>
        <LinearGradient id="bedroom-wall" colors={['#8d2347', '#6a1535']} />
        <LinearGradient id="bedroom-sky" colors={skyColors(afternoon)} />
        <LinearGradient id="bedroom-table" colors={['#fff4e6', '#d9b6b0']} />
        <LinearGradient id="bedroom-gold" colors={['#f7dfa0', '#c08d38']} horizontal />
        <LinearGradient id="bedroom-curtain" colors={['#fbd9dd', '#d98ea4']} horizontal />
      </defs>
      <rect width="270" height="480" fill="url(#bedroom-wall)" />
      <path d="M14 30h34v270H14z" fill="none" stroke="#a63a5d" strokeWidth="2" />

      <path d="M66 340V130a72 72 0 0 1 144 0v210z" fill="#fff4e6" />
      <clipPath id="bedroom-window"><path d="M74 332V130a64 64 0 0 1 128 0v202z" /></clipPath>
      <g clipPath="url(#bedroom-window)">
        <rect x="70" y="60" width="140" height="280" fill="url(#bedroom-sky)" />
        <circle cx="104" cy="206" r="17" fill="#fff6dc" />
        <path d="M130 130q12-14 28-6q14-12 30 2q14 0 16 8z" fill="#fff" opacity=".45" />
        <EiffelTower x={166} y={320} scale={.56} fill="#8a6d93" detail="#6d5680" />
        <path d="M70 300h24v-12h26v10h34v-14h22v12h34v60H70z" fill="#6d5680" />
      </g>
      <path d="M138 66v266M74 190h128" stroke="#fff4e6" strokeWidth="5" />

      <path d="M50 44h60q-2 120-34 190q-10 60-6 120H36q-2-160 14-310z" fill="url(#bedroom-curtain)" />
      <path d="M66 48q0 120-16 300M88 48q-4 110-30 190" stroke="#c4748c" strokeWidth="2" fill="none" opacity=".7" />
      <path d="M224 44h-56q2 110 38 190q10 60 6 120h36q2-160-18-310z" fill="url(#bedroom-curtain)" />
      <path d="M210 48q2 120 22 300M190 48q4 110 34 190" stroke="#c4748c" strokeWidth="2" fill="none" opacity=".7" />
      <rect x="30" y="38" width="212" height="8" rx="4" fill="url(#bedroom-gold)" />

      <rect y="372" width="270" height="22" fill="url(#bedroom-table)" />
      <path d="M0 394h270v86H0z" fill="#4e0c25" />
      <path d="M22 410h100v50H22zM148 410h100v50H148z" fill="none" stroke="#8d2347" strokeWidth="2" />
      <circle cx="72" cy="435" r="4" fill="#e7b858" />
      <circle cx="198" cy="435" r="4" fill="#e7b858" />

      <Lavender x={214} y={336} scale={.8} />
      <path d="M200 330h28q8 26-2 46h-24q-10-20-2-46z" fill="#fbe9e4" opacity=".92" />
      <path d="M216 330h12q8 26-2 46h-10z" fill="#d9a9b0" opacity=".7" />
      <PerfumeBottle id="bedroom-bottle" progress={0} x={122} y={316} scale={.39} />
      <g fill="#fff9ef" stroke="#d9b6b0" strokeWidth=".6">
        {pearls.map(({ x, y }) => <circle key={x} cx={x} cy={y} r="3" />)}
      </g>
    </>
  )
}

export function LeavingScene() {
  return (
    <>
      <defs>
        <LinearGradient id="hall-wall" colors={['#5c0f2a', '#3a0a1c']} />
        <LinearGradient id="hall-sky" colors={skyColors(dusk)} />
        <LinearGradient id="hall-light" colors={['#f4c27e', '#7a3d3a']} />
      </defs>
      <rect width="270" height="480" fill="url(#hall-wall)" />
      <path d="M8 60h34v280H8z" fill="none" stroke="#7d1f40" strokeWidth="2" />
      <path d="M228 60h34v280h-34z" fill="none" stroke="#7d1f40" strokeWidth="2" />

      <path d="M54 396V126a81 81 0 0 1 162 0v270z" fill="#e9c9ae" />
      <clipPath id="hall-doorway"><path d="M62 396V126a73 73 0 0 1 146 0v270z" /></clipPath>
      <g clipPath="url(#hall-doorway)">
        <rect x="60" y="50" width="150" height="350" fill="url(#hall-sky)" />
        <path d="M130 120q12-14 28-6q14-12 30 2q12 0 16 8z" fill="#fff" opacity=".25" />
        <EiffelTower x={174} y={352} scale={.72} fill="#5d4672" detail="#46345c" />
        <g transform="translate(46 118) scale(.34)">
          {duskHouses.map((house) => <House key={house.x} {...house} palette={dusk} light={.9} />)}
        </g>
        <path d="M60 352h150v50H60z" fill="#4a3555" />
        <path d="M60 362h150M60 376h150" stroke="#6b4a73" strokeWidth="2" />
      </g>

      <path d="M54 126L22 104v316l32-24z" fill="#8d2347" />
      <path d="M28 124l20 14v112l-20 2zM28 268l20-2v110l-20 16z" fill="#6a1535" stroke="#b0446a" />
      <path d="M216 126l32-22v316l-32-24z" fill="#8d2347" />
      <path d="M242 124l-20 14v112l20 2zM242 268l-20-2v110l20 16z" fill="#6a1535" stroke="#b0446a" />
      <circle cx="51" cy="262" r="3.5" fill="#e7b858" />
      <circle cx="219" cy="262" r="3.5" fill="#e7b858" />

      <path d="M0 480v-46l54-38h162l54 38v46z" fill="#4e1a25" />
      <path d="M62 396h146l40 84H22z" fill="url(#hall-light)" opacity=".85" />
      <path d="M100 420q18-7 40 0l14 60H76z" fill="#2b0d18" opacity=".55" />
      <WalkingWoman id="woman" x={119} y={406} scale={1.02} />
    </>
  )
}

export function ClosingDoorScene() {
  return (
    <>
      <defs>
        <LinearGradient id="street-wall" colors={['#2a2040', '#151022']} />
        <LinearGradient id="street-door" colors={['#5c0f2a', '#330716']} horizontal />
        <Glow id="street-glow" color="#ffcf73" />
        <LinearGradient id="street-light" colors={['#ffe6a6', '#e7a94a']} />
      </defs>
      <rect width="270" height="480" fill="url(#street-wall)" />
      <g stroke="#3a2e52" strokeWidth="1.5">
        {brickRows.map(({ y, left, right }) => <path key={y} d={`M0 ${y}h270M${left} ${y}v40M${right} ${y}v40`} />)}
      </g>

      <path d="M44 410V150a91 91 0 0 1 182 0v260z" fill="#4b3d63" />
      <path d="M50 410V150a85 85 0 0 1 170 0v260" fill="none" stroke="#6d5c88" strokeWidth="2" />
      <path d="M122 52h26l-5 28h-16z" fill="#6d5c88" />
      <path d="M60 410V150a75 75 0 0 1 150 0v260z" fill="#12091a" />
      <path d="M66 142a69 69 0 0 1 138 0z" fill="#e7a94a" opacity=".4" />
      <path d="M135 142V73M135 142L86 93M135 142l49-49M100 142a35 35 0 0 1 70 0" stroke="#12091a" strokeWidth="3.5" fill="none" />

      <path d="M66 150h66v258H66zM138 150h66v258h-66z" fill="url(#street-door)" />
      {doorPanels.map((x) => (
        <g key={x}>
          <path d={`M${x} 162h50v92h-50zM${x} 270h50v40h-50zM${x} 326h50v70h-50z`} fill="#4a0c22" stroke="#8d2347" strokeWidth="1.5" />
          <path d={`M${x + 8} 170h34v76h-34zM${x + 8} 334h34v54h-34z`} fill="none" stroke="#6a1535" strokeWidth="1.5" />
        </g>
      ))}
      <rect x="132" y="150" width="6" height="258" fill="url(#street-light)" />
      <ellipse cx="135" cy="280" rx="34" ry="150" fill="url(#street-glow)" opacity=".45" />
      <circle cx="126" cy="290" r="4" fill="#e7b858" />
      <circle cx="144" cy="290" r="4" fill="#e7b858" />

      <circle cx="243" cy="176" r="52" fill="url(#street-glow)" opacity=".7" />
      <path d="M243 140v14M234 154h18l-4 30h-10z" stroke="#0b0812" strokeWidth="2.5" fill="#ffd98a" />
      <path d="M231 154l12-9l12 9z" fill="#0b0812" />
      <rect x="14" y="166" width="24" height="18" rx="2" fill="#27407a" stroke="#dfe6f5" />
      <text x="26" y="180" textAnchor="middle" fill="#fff" style={{ font: `700 13px ${serif}` }}>18</text>

      <path d="M34 408h202v16H34z" fill="#5d4d78" />
      <path d="M20 424h230v18H20z" fill="#40325a" />
      <path d="M0 442h270v38H0z" fill="#171022" />
      <path d="M132 408h6l26 72h-58z" fill="#ffd98a" opacity=".5" />
      <Lavender x={26} y={412} scale={.56} atNight />
      <path d="M12 406h28l-4 20H16z" fill="#7d1538" />
      <Lavender x={246} y={412} scale={.56} atNight />
      <path d="M232 406h28l-4 20h-20z" fill="#7d1538" />
    </>
  )
}

export function NightScene() {
  return (
    <>
      <defs>
        <LinearGradient id="night-sky" colors={skyColors(night)} />
        <Glow id="night-glow" color="#b04a7c" />
      </defs>
      <rect width="270" height="480" fill="url(#night-sky)" />
      <circle cx="135" cy="230" r="160" fill="url(#night-glow)" opacity=".55" />
      <g fill="#fff">
        {nightStars.map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />)}
      </g>
      <EiffelTower x={226} y={350} scale={.76} fill="#2f2040" detail="#1a1226" />
      <g transform="translate(0 60) scale(.45)">
        {nightHouses.map((house) => <House key={house.x} {...house} palette={night} light={1} />)}
      </g>
      <path d="M0 352h270v128H0z" fill="#0f0a17" />
      <rect y="350" width="270" height="7" fill="#4b3d63" />
      <PerfumeBottle id="night-bottle" progress={100} x={135} y={256} scale={.66} />
      <text x="135" y="412" textAnchor="middle" fill="#fff8ed" style={{ font: `italic 700 20px ${serif}` }}>A porta se fecha.</text>
      <text x="135" y="440" textAnchor="middle" fill="#f6c7d7" style={{ font: `italic 700 20px ${serif}` }}>A noite se abre.</text>
    </>
  )
}
