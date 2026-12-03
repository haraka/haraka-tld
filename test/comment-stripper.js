import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { describe, it } from 'node:test'
import { finished } from 'node:stream/promises'

import CommentStripper from '../lib/comment-stripper.js'

const rawFile = path.resolve('test', 'fixtures', 'raw')
const outFile = path.resolve('test', 'fixtures', 'out')

describe('comment-stripper', () => {
  it('removes blank lines and comments', async () => {
    const rs = fs.createReadStream(rawFile)
    const ws = fs.createWriteStream(outFile)
    rs.pipe(new CommentStripper()).pipe(ws)
    await finished(ws)
  })

  it('handles buffer input requiring decoding', async () => {
    const stripper = new CommentStripper()
    let output = ''
    stripper.on('data', (chunk) => {
      output += chunk.toString()
    })

    // Write a buffer to trigger the decoding logic in _transform
    stripper.write(Buffer.from('line1\n//comment\n\nline2\n'))
    stripper.end()
    await finished(stripper)

    assert.equal(output, 'line1\nline2\n')
  })
})
