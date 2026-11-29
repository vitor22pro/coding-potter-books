import { test } from 'node:test'
import assert from 'node:assert/strict'
import { extrairAno } from './extrairAno.js'

test('extrai o ano de formatos diferentes', () => {
  assert.equal(extrairAno('Jun 26, 1997'), '1997')
  assert.equal(extrairAno('1998-07-02'), '1998')
  assert.equal(extrairAno('08/07/2000'), '2000')
})

test('retorna null quando não há ano', () => {
  assert.equal(extrairAno(undefined), null)
  assert.equal(extrairAno(null), null)
  assert.equal(extrairAno(''), null)
  assert.equal(extrairAno('sem data'), null)
})
