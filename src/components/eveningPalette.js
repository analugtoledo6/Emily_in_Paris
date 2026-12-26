const palettes = [
  { skyTop: '#e58f9b', skyMiddle: '#f7c4cf', horizon: '#f8cf86', roof: '#6d5680', shadow: '#46365a', wall: '#c99aa6' },
  { skyTop: '#2b2145', skyMiddle: '#7a3763', horizon: '#e5909a', roof: '#3f2f56', shadow: '#251b35', wall: '#6b4a73' },
  { skyTop: '#0c0914', skyMiddle: '#251333', horizon: '#7c1f49', roof: '#1a1226', shadow: '#0b0812', wall: '#2c1f3a' },
]

export const serif = "'Playfair Display',Georgia,serif"

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

function toChannels(color) {
  return [1, 3, 5].map((start) => parseInt(color.slice(start, start + 2), 16))
}

export function mixColors(from, to, ratio) {
  const target = toChannels(to)
  const mixed = toChannels(from).map((channel, index) => Math.round(channel + (target[index] - channel) * ratio))
  return `#${mixed.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`
}

export function paletteAt(progress) {
  const index = progress < 50 ? 0 : 1
  const ratio = (progress - index * 50) / 50
  const from = palettes[index]
  const to = palettes[index + 1]
  return Object.fromEntries(Object.keys(from).map((name) => [name, mixColors(from[name], to[name], ratio)]))
}

export function skyColors(palette) {
  return [palette.skyTop, palette.skyMiddle, palette.horizon]
}
