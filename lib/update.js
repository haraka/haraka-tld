import fs from 'node:fs'
import fsp from 'node:fs/promises'
import path from 'node:path'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'

import CommentStripper from './comment-stripper.js'

const pslFile = path.resolve(import.meta.dirname, '..', 'etc', 'public-suffix-list')
const PSL_URL = 'https://publicsuffix.org/list/effective_tld_names.dat'
const UA_HEADER = { 'User-Agent': 'Haraka-TLD' }

/**
 * @typedef {object} FetchOptions
 * @property {typeof fetch} [fetch]
 * @property {string} [url] defaults to the publicsuffix.org list
 */

/**
 * Download the PSL if the remote copy is newer than ours.
 * @param {FetchOptions & { dest?: string }} [opts] dest defaults to the bundled PSL
 * @returns {Promise<boolean>} whether the file was replaced
 */
export const updatePSLfile = async (opts = {}) => {
  const dest = opts.dest ?? pslFile
  const isNewer = await isRemoteNewer(dest, opts)
  if (!isNewer) return false
  await download(dest, opts)
  return true
}

/**
 * Stats of a regular file. Anything else at filePath is removed.
 * @param {string} [filePath]
 * @returns {Promise<fs.Stats | null>}
 */
export const getFileStats = async (filePath = pslFile) => {
  try {
    const stats = await fsp.stat(filePath)
    if (stats.isFile()) return stats

    if (stats.isDirectory()) {
      await fsp.rmdir(filePath)
    } else {
      await fsp.unlink(filePath)
    }
    return null
  } catch {
    return null
  }
}

/**
 * @param {string | null} [dest] defaults to the bundled PSL
 * @param {FetchOptions} [opts]
 * @returns {Promise<boolean>} false on any error
 */
export const isRemoteNewer = async (dest, opts = {}) => {
  if (!dest) dest = pslFile
  const fetchImpl = opts.fetch ?? fetch
  const url = opts.url ?? PSL_URL

  const stats = await getFileStats(dest)
  /** @type {Record<string, string>} */
  const headers = { ...UA_HEADER }
  if (stats) headers['If-Modified-Since'] = stats.mtime.toUTCString()

  try {
    const res = await fetchImpl(url, {
      method: 'HEAD',
      headers,
      signal: AbortSignal.timeout(30_000),
    })
    return res.status === 200
  } catch {
    return false
  }
}

/**
 * Download the PSL to dest, without comments or blank lines.
 * @param {string | null} [dest] defaults to the bundled PSL
 * @param {FetchOptions} [opts]
 * @returns {Promise<true>}
 * @throws {Error} on a non-2xx response or a write failure; dest is untouched
 */
export const download = async (dest, opts = {}) => {
  if (!dest) dest = pslFile
  const fetchImpl = opts.fetch ?? fetch
  const url = opts.url ?? PSL_URL
  const tmpFile = `${dest}.tmp`

  const res = await fetchImpl(url, {
    headers: UA_HEADER,
    signal: AbortSignal.timeout(60_000),
  })
  if (!res.ok) throw new Error(`response code ${res.status} not handled!`)

  try {
    await pipeline(
      Readable.fromWeb(/** @type {import('node:stream/web').ReadableStream} */ (res.body)),
      new CommentStripper(),
      fs.createWriteStream(tmpFile),
    )
    await fsp.rename(tmpFile, dest)
  } catch (err) {
    await fsp.unlink(tmpFile).catch(() => {})
    throw err
  }
  return true
}
