import { StringDecoder } from 'node:string_decoder'
import { Transform } from 'node:stream'

/**
 * @typedef {import('node:stream').TransformOptions & {
 *   encoding?: BufferEncoding,
 *   separator?: string,
 *   bytes?: number,
 * }} CommentStripperOptions
 */

/** Drops blank lines and `//` comments from a line-oriented stream. */
export default class CommentStripper extends Transform {
  /** @param {CommentStripperOptions} [options] */
  constructor(options = {}) {
    super(options)

    this._encoding = options.encoding ?? 'utf8'
    this._separator = options.separator ?? '\n'
    this._buffer = ''
    this._decoder = new StringDecoder(this._encoding)

    this.bytes = options.bytes ?? 0
  }

  /**
   * @param {Buffer | string} chunk
   * @param {BufferEncoding | 'buffer'} encoding
   * @param {import('node:stream').TransformCallback} done
   */
  _transform(chunk, encoding, done) {
    this.bytes += chunk.length

    if (encoding !== this._encoding) {
      // this is likely 'buffer' when the source is a binary stream
      this._buffer += this._decoder.write(/** @type {Buffer} */ (chunk))
    } else {
      // already decoded
      this._buffer += chunk
    }

    const lines = this._buffer.split(this._separator)
    this._buffer = lines.pop() ?? ''

    for (const line of lines) {
      if (/^$/.test(line)) continue // blank lines
      if (/^\/\//.test(line)) continue // comments
      this.push(`${line}\n`)
    }

    done()
  }

  /** @param {import('node:stream').TransformCallback} done */
  _flush(done) {
    // trailing text (after last separator)
    const rem = this._buffer.trim()
    if (rem) this.push(rem)
    this._buffer = ''
    done()
  }
}
