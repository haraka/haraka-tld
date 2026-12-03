import * as tlds from '@haraka/tld'
import { get_organizational_domain, ready, top_level_tlds } from '@haraka/tld'

await ready
const od: string | null = get_organizational_domain('mail.example.com')
const isSuffix: boolean = tlds.is_public_suffix('co.uk')
const split: string[] = tlds.split_hostname('host.example.co.uk', 3)
const parts: { tld: string; org: string; host: string } = tlds.asParts('www.bbc.co.uk')
const hasCom: boolean = top_level_tlds.has('com') && tlds.two_level_tlds.has('co.uk')
const rules: Map<string, unknown[]> = tlds.public_suffix_list
await tlds.load_tld_files()
await tlds.load_public_suffix_list()

// @ts-expect-error level is 1, 2 or 3
tlds.split_hostname('example.com', 4)
// @ts-expect-error the lists are read-only bindings
tlds.top_level_tlds = new Set()

export type Unused = [typeof od, typeof isSuffix, typeof split, typeof parts, typeof hasCom, typeof rules]
