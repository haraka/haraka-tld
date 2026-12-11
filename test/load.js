import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'
import { pathToFileURL } from 'node:url'

// a file URL: import() on Windows rejects an absolute path
const index = pathToFileURL(path.resolve(import.meta.dirname, '..', 'index.js')).href
const bundled_psl = path.resolve(import.meta.dirname, '..', 'etc', 'public-suffix-list')

const run = (code, env = {}) => {
  // cluster.fork needs a script file to run
  const script = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'tld-run-')), 'run.mjs')
  fs.writeFileSync(script, code)
  const r = spawnSync(process.execPath, [script], {
    encoding: 'utf8',
    env: { ...process.env, HARAKA_LOGS_SUPPRESS: '1', ...env },
    timeout: 20_000,
  })
  fs.rmSync(path.dirname(script), { recursive: true, force: true })
  assert.equal(r.status, 0, r.stderr)
  return r.stdout.trim()
}

describe('initial load', () => {
  it('has every list loaded when the import returns', () => {
    const out = run(`
      const t = await import(${JSON.stringify(index)})
      console.log([t.public_suffix_list.size, t.top_level_tlds.size, t.two_level_tlds.size, t.three_level_tlds.size].every(Boolean))
    `)
    assert.equal(out, 'true')
  })

  it('writes nothing to stdout', () => {
    assert.equal(run(`await import(${JSON.stringify(index)})`, { HARAKA_LOGS_SUPPRESS: 'false' }), '')
  })

  it('a later reload still logs', () => {
    const out = run(`const t = await import(${JSON.stringify(index)}); await t.load_public_suffix_list()`, {
      HARAKA_LOGS_SUPPRESS: 'false',
    })
    assert.match(out, /loaded Public Suffixes: \d+/)
  })
})

describe('HARAKA_TLD_DIR', () => {
  let dir
  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tld-dir-'))
  })
  afterEach(() => {
    fs.rmSync(dir, { recursive: true, force: true })
  })

  const withSentinel = (name) => `${fs.readFileSync(bundled_psl, 'utf8')}\n${name}\n`

  it('loads the refreshed PSL from it', () => {
    fs.writeFileSync(path.join(dir, 'public-suffix-list'), withSentinel('refreshed.example'))
    const out = run(
      `const t = await import(${JSON.stringify(index)}); console.log(t.is_public_suffix('refreshed.example'))`,
      { HARAKA_TLD_DIR: dir },
    )
    assert.equal(out, 'true')
  })

  it('falls back to the bundled PSL until one is refreshed', () => {
    const out = run(
      `const t = await import(${JSON.stringify(index)}); console.log(t.is_public_suffix('com'), t.is_public_suffix('refreshed.example'))`,
      { HARAKA_TLD_DIR: dir },
    )
    assert.equal(out, 'true false')
  })

  it('a cluster worker reloads the PSL when it is replaced', () => {
    const psl = path.join(dir, 'public-suffix-list')
    fs.writeFileSync(psl, withSentinel('before.example'))
    const out = run(
      `
      import cluster from 'node:cluster'
      import fs from 'node:fs'
      if (cluster.isPrimary) {
        const worker = cluster.fork()
        worker.on('message', (msg) => {
          if (msg === 'loaded') {
            fs.writeFileSync(${JSON.stringify(`${psl}.tmp`)}, fs.readFileSync(${JSON.stringify(psl)}, 'utf8') + 'after.example\\n')
            fs.renameSync(${JSON.stringify(`${psl}.tmp`)}, ${JSON.stringify(psl)})
          } else {
            console.log(msg)
            worker.kill()
          }
        })
      } else {
        const t = await import(${JSON.stringify(index)})
        process.send('loaded')
        const until = Date.now() + 10_000
        while (!t.is_public_suffix('after.example') && Date.now() < until) await new Promise((r) => setTimeout(r, 50))
        process.send(String(t.is_public_suffix('after.example')))
      }
      `,
      { HARAKA_TLD_DIR: dir },
    )
    assert.equal(out, 'true')
  })
})
