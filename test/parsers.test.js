import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseRuby } from '../runners/syntax/_parsers.js'

test('parseRuby reads the classic `ruby -c` format (Ruby 3.1, Debian bookworm)', () => {
  const out = 'main.rb:2: syntax error, unexpected end-of-input, expecting `end\'\n'
  const d = parseRuby(out)
  assert.equal(d.length, 1)
  assert.equal(d[0].line, 2)
  assert.match(d[0].message, /syntax error/)
})

test('parseRuby reads the Ruby 3.3+ format with the "ruby:" prefix', () => {
  const out = "ruby: /tmp/sbx-host-abc/main.rb:2: syntax error, unexpected end-of-input, expecting `end' or dummy end (SyntaxError)\n  puts 1\n        ^\n"
  const d = parseRuby(out)
  assert.equal(d.length, 1)
  assert.equal(d[0].line, 2)
  assert.ok(!d[0].message.endsWith('(SyntaxError)'))
})

test('parseRuby returns nothing for clean code', () => {
  assert.deepEqual(parseRuby('Syntax OK\n'), [])
})
