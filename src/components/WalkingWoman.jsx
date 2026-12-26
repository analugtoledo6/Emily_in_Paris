import { LinearGradient } from './SceneParts.jsx'

const coatShape = 'M-7-241C-15-239-21-236-23-227C-24-206-16-186-12.5-170C-14-142-20-106-28-74Q-10-60 6-67Q26-58 47-82C34-108 17-142 12.5-170C16-186 24-206 23-227C21-236 15-239 7-241z'

function Legs() {
  return (
    <>
      <path d="M4-84C7-66 11-54 14-42C16-30 20-20 23-10L29-13C29-26 27-36 24-46C21-60 20-74 18-84z" fill="#2a1c30" />
      <path d="M21-15l8.5-4c3 5 5 9 5 14c1 7-1 13-4 18c-3 1-6-1-7-4c1-8 0-16-2.5-24z" fill="#7d1538" />
      <path d="M34-6l5-1l0 3l-5 2z" fill="#4e0c25" />
      <path d="M-13-84C-14-66-14-54-12-40C-12-24-11-10-10 4L-4 4C-2-12 0-26-1-42C0-58 1-70 2-84z" fill="#3a2842" />
      <path d="M-11.5-4h8.5l1 9q3 6 1 10h-12q-1-10 1.5-19z" fill="#a31740" />
      <path d="M-11 13h2.5v7H-11z" fill="#5c0f2a" />
    </>
  )
}

function Handbag() {
  return (
    <g transform="rotate(-14 44 -146)">
      <path d="M36-129q0-17 8-17t8 17" stroke="#5c0f2a" strokeWidth="2" fill="none" />
      <path d="M32-130h24l2 20q0 3-3 3H33q-3 0-3-3z" fill="#7d1538" />
      <path d="M32-130h24l-7 9q-5 3-10 0z" fill="#a31740" />
      <circle cx="44" cy="-119" r="2" fill="#f0cf86" />
    </g>
  )
}

function Arms() {
  return (
    <>
      <path d="M18-227C29-214 33-200 35-186C37-174 39-164 42-155" stroke="#cf5a84" strokeWidth="9.5" strokeLinecap="round" fill="none" />
      <ellipse cx="43.5" cy="-149" rx="3.6" ry="5" fill="#f2c3a5" transform="rotate(-16 43.5 -149)" />
      <Handbag />
      <path d="M-16-228C-29-219-39-201-46-184C-51-171-56-160-62-150" stroke="#e5789d" strokeWidth="9.5" strokeLinecap="round" fill="none" />
      <path d="M-22-219C-32-208-40-190-47-174" stroke="#fbc3d3" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity=".7" />
      <path d="M-64-152q-5 3-5 8q0 4 4 4q5-1 7-7z" fill="#f2c3a5" />
    </>
  )
}

function Coat({ id }) {
  return (
    <>
      <path d={coatShape} fill={`url(#${id}-coat)`} />
      <g clipPath={`url(#${id}-coat-shape)`}>
        <g stroke="#fbd3df" strokeWidth="1.3" opacity=".7" fill="none">
          <path d="M-8-241C-8-206-6-186-5-170C-5-140-8-106-12-60M8-241C8-206 6-186 5-170C8-140 20-108 30-62M0-241V-170C1-140 6-106 9-60" />
          <path d="M-26-222Q0-216 26-222M-24-204Q0-198 24-204M-20-186Q0-181 20-186M-22-146Q2-138 26-148M-26-126Q6-114 34-128M-32-106Q8-92 44-108M-36-86Q8-70 52-92" />
        </g>
        <path d="M7-241C12-206 8-186 7-170C12-140 28-108 38-60H70V-245z" fill="#a83465" opacity=".28" />
        <path d="M-8-164C-8-136-14-106-19-74M9-164C15-136 28-106 37-78M2-140C4-116 12-92 14-66" stroke="#b84a76" strokeWidth="1.5" fill="none" />
      </g>
    </>
  )
}

function Bow() {
  return (
    <>
      <path d="M-13.5-173Q0-168 13.5-173l.5 7Q0-161-14-166z" fill="#7d1538" />
      <path d="M1-166C8-158 14-150 24-146L22-140C12-144 4-152-1-164zM0-166C4-156 6-146 12-136L7-134C1-144-2-156-2-165z" fill="#7d1538" />
      <path d="M0-168c-7-9-16-7-15 0c0 6 9 5 15 0c6 5 15 6 15 0c1-7-8-9-15 0z" fill="#a31740" />
      <circle cy="-168" r="2.6" fill="#c9254f" />
    </>
  )
}

function Hair({ id }) {
  return (
    <>
      <path d="M-11-268C-18-258-20-250-17-243C-15-236-22-232-21-224C-20-216-15-214-14-207C-13-200-8-196-2-195C-3-199-3-201-2-203C2-195 8-191 16-190C13-194 13-197 13-200C20-194 29-194 37-199C31-200 28-203 26-206C32-205 38-208 42-213C33-213 30-218 28-224C26-232 19-236 18-243C18-251 17-259 11-268z" fill={`url(#${id}-hair)`} />
      <path d="M-9-262C-15-252-12-246-11-240C-10-232-16-228-14-221C-13-214-8-212-8-205M-3-262C-8-250-3-244-2-236C-1-228-6-223-2-215C1-208 4-206 7-198M4-262C8-252 4-246 7-238C10-230 9-224 13-217C17-210 20-206 26-201M10-260C14-252 11-246 14-240C18-233 20-227 23-220C26-214 30-211 34-210" stroke="#c08560" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity=".8" />
    </>
  )
}

function Beret({ id }) {
  return (
    <g transform="translate(0 -266) rotate(-9) scale(.88) translate(0 266)">
      <path d="M-14-265q14 5 28 0v5q-14 5-28 0z" fill="#7d1538" />
      <path d="M-22-268C-25-282-10-290 3-289C17-289 27-280 23-270C20-262 9-263 0-263C-10-262-20-262-22-268z" fill={`url(#${id}-beret)`} />
      <path d="M-15-277q8-8 20-7" stroke="#ff9db4" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity=".75" />
      <path d="M2-289q0-4 3-5" stroke="#a31740" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </g>
  )
}

function WalkingWoman({ id, x, y, scale }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <LinearGradient id={`${id}-coat`} colors={['#f7a8c0', '#ec7fa3', '#cf5a84']} horizontal />
        <LinearGradient id={`${id}-beret`} colors={['#e0345f', '#a31740']} horizontal />
        <LinearGradient id={`${id}-hair`} colors={['#8a5438', '#5d3325', '#3d2019']} />
        <clipPath id={`${id}-coat-shape`}><path d={coatShape} /></clipPath>
      </defs>
      <Legs />
      <path d="M-26-79Q-10-65 6-72Q26-63 44-86l5 7Q27-51 6-60Q-12-52-30-68z" fill="#7d1538" />
      <Arms />
      <path d="M-5-250h10v12h-10z" fill="#e3ad8f" />
      <Coat id={id} />
      <Bow />
      <Hair id={id} />
      <Beret id={id} />
    </g>
  )
}

export default WalkingWoman
