import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { describe, it } from 'node:test'

const require = createRequire(import.meta.url)

describe('package entry', () => {
  it('import() exposes the API', async () => {
    const tlds = await import('@haraka/tld')
    await tlds.ready
    assert.equal(tlds.get_organizational_domain('mail.example.co.uk'), 'example.co.uk')
  })

  it('require() returns the same module', async () => {
    const tlds = require('@haraka/tld')
    assert.equal(tlds.get_organizational_domain, (await import('@haraka/tld')).get_organizational_domain)
    await tlds.ready
    assert.ok(tlds.top_level_tlds.has('com'))
  })

  it('rejects deep imports', async () => {
    await assert.rejects(import('@haraka/tld/lib/update.js'), {
      code: 'ERR_PACKAGE_PATH_NOT_EXPORTED',
    })
    assert.throws(() => require('@haraka/tld/lib/update.js'), {
      code: 'ERR_PACKAGE_PATH_NOT_EXPORTED',
    })
  })
})
