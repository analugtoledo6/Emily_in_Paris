import assert from 'node:assert/strict'
import { test } from 'node:test'
import { mixColors, paletteAt } from '../src/components/eveningPalette.js'

test('mistura de cores respeita o inicio, o meio e o fim', () => {
  assert.equal(mixColors('#000000', '#ffffff', 0), '#000000')
  assert.equal(mixColors('#000000', '#ffffff', .5), '#808080')
  assert.equal(mixColors('#000000', '#ffffff', 1), '#ffffff')
})

test('paleta do perfume tem cores validas em todos os horarios', () => {
  for (let progress = 0; progress <= 100; progress += 1) {
    Object.values(paletteAt(progress)).forEach((color) => assert.match(color, /^#[0-9a-f]{6}$/))
  }
})
