# Changelog

The format is based on [Keep a Changelog](https://keepachangelog.com/).

### Unreleased

### [2.1.1] - 2026-12-11

- fix: load silently on import #109

### [2.1.0] - 2026-12-11

- change: load the lists synchronously on import
- feat: HARAKA_TLD_DIR holds the updated PSL #107
- change: only the cluster primary downloads the PSL
- feat: workers reload the PSL when it's replaced
- chore: prettier ignores the agent docs

### [2.0.1] - 2026-12-03

- fix: a failed load isn't an unhandled rejection
- build: double-quote coverage globs (Windows)
- build(types): emit declarations with strict

### [2.0.0] - 2026-12-03

- change: publish as @haraka/tld
- change: convert to ESM, require Node 24+
- change: exports map; no deep imports
- feat: .d.ts generated from JSDoc
- feat(update): updatePSLfile accepts opts.dest
- doc(README): show the ESM import

### [1.3.7] - 2026-11-03

- chore: update TLD files

### [1.3.6] - 2026-06-08

- trim output in load_tld_files to 2 lines
- chore: update TLD files

### [1.3.5] - 2026-05-27

- fix(split_hostname): normalize Unicode IDN input to punycode before TLD lookup
- fix(load_public_suffix_list): replace maps so stale rules drop
- chore(update): replace node:https with fetch for PSL updates
- chore(load_public_suffix_list): tighten PSL comment check to `//`
- chore: export `load_public_suffix_list` and `load_tld_files`
- docs(README): `top_level_tlds` is a `Set`; use `.has(name)` not `[name]`
- dep(punycode.js): removed, use node:url

### [1.3.4] - 2026-05-13

- chore: update TLD files
- ci: updates

### [1.3.3] - 2026-03-31

- ci(release): add contents: read permission

### [1.3.2] - 2026-03-31

- style: ES2024 updates throughout
- update TLD files
- ci: add explicit GHA permissions
- test: replace mocha with node:test
- test: add additional tests targeting coverage

### [1.3.1] - 2026-03-24

- updated TLD files
- remove unnecessary done callbacks in synchronous tests (#94)

### [1.3.0] - 2026-02-06

- doc(README): improve docs with code fences
- feat: added asParts
- updated TLD files

### [1.2.8] - 2026-01-27

- updated TLD files
- in split_hostname, verify host input is a string

### [1.2.4] - 2025-04-10

- updated TLD files

### [1.2.3] - 2025-01-09

- updated TLD files
- lint: updated to eslint 9
- prefix node builtin modules with 'node:'

### [1.2.2] - 2024-09-27

- updated TLD files
- doc(CONTRIBUTORS): added
- chore: automated code formatting
- lint: remove duplicate / stale rules from .eslintrc

### [1.2.1] - 2024-04-03

- dep(punycode): specify as punycode.js
  - which always avoid name conflict with stale node.js built-in
- doc(README): update ci badge URLs (#82)
- dep(mocha & eslint): remove from devDeps (install with npx)
- pkg: add ./test to .npmignore

### [1.2.0] - 2023-12-12

- dep(punycode): correctly specify (with trailing /)
  - to override built-in, which emits warnings

### [1.1.2] - 2023-12-11

- updated TLD files
- Update README.md (#78)

### [1.1.1] - 2023-06-16

- updated TLD files
- fix: update_tld_files and update installed copies (#76)

### [1.1.0] - 2022-09-29

- updated TLD files
- switch http -> https for extra-tlds URL
- for PSL updater, use project root, #74

### [1.0.34] - 2022-06-05

- ci: reusable workflows from haraka/.github
- ci: fix publish workflow (#66)
- ci: workflow tweaks (#64)
- ci: add codeql.yml (#65)
- ci: update codeclimate config
- chore: replace some promises with async/await

#### 1.0.30 - 2022-05-23

- update TLD files
- dep(\*): pin major versions

#### 1.0.29 - 2021-10-10

- update TLD files
- upon merge to master, automatically publish new version

#### 1.0.28 - 2021-06-09

- update TLD files & bump version
- allow disabling logging with env.HARAKA_LOGS_SUPPRESS

### 1.0.27 - 2021-01-05

- update TLD files & bump version

### 1.0.26 - 2020-10-23

- bump version
- replace travis & AppVeyor with GH workflow

### 2019-08-19

- unref interval, so node.js process exits normally (#52)

### 1.0.24 - 2019-04-09

- add an automatic PSL updater, updates the PSL each 15 days
- assuming no ill effects, after some release validation, extend to the other TLD files
- and say goodbye to `update TLD files` releases

### 1.0.23 - 2019-03-30

- update TLD files

### 1.0.22 - 2018-11-14

- update TLD files

### 1.0.21 - 2018-07-20

- update TLD files

### 1.0.20 - 2018-06-15

- update TLD files

### 1.0.19 - 2018-03-07

- update TLD files

### 1.0.18 - 2017-12-30

- update TLD files

### 1.0.17 - 2017-09-10

- update TLD files

### 1.0.16 - 2017-07-30

- update TLD files
- dev/CI updates

### 1.0.15 - 2017-06-16

- update TLD files
- update for eslint4 compat

### 1.0.14 - 2017-05-22

- update TLD files

### 1.0.13 - Feb 01, 2017

- update TLD files
- added INSTALL section to README
- inherit lint rules from eslint-plugin-haraka
- remove grunt-version-check (replaced by greenkeeper)
- remove Grunt entirely

### 1.0.12 - Dec 28, 2016

- update TLD files

### 1.0.11 - Nov 13, 2016

- update TLD files

### 1.0.10 - Oct 06, 2016

- update TLD files
- update lint / code coverage meta

### 1.0.9 - Aug 22, 2016

- update TLD files

### 1.0.7 - Jul 20, 2016

- update TLD files
- update dep version numbers

### 1.0.6 - Jun 20, 2016

- update TLD files
- added curl -S (report errors) and -f (don't save files when HTTP errors encountered)

### 1.0.5 - May 16, 2016

- updated TLD files

### 1.0.4 - Feb 22, 2016

- use `__dirname` for installed base path

### 1.0.2 - Feb 05, 2016

- updated lists
- added Gruntfile.js

### 1.0.1 - Feb 05, 2016

- update path to etc dir

[1.04]: https://github.com/haraka/haraka-tld/releases/tag/1.04
[1.0.6]: https://github.com/haraka/haraka-tld/releases/tag/v1.0.6
[1.0.8]: https://github.com/haraka/haraka-tld/releases/tag/1.0.8
[1.0.11]: https://github.com/haraka/haraka-tld/releases/tag/1.0.11
[1.0.27]: https://github.com/haraka/haraka-tld/releases/tag/1.0.27
[1.0.29]: https://github.com/haraka/haraka-tld/releases/tag/1.0.29
[1.0.30]: https://github.com/haraka/haraka-tld/releases/tag/1.0.30
[1.0.31]: https://github.com/haraka/haraka-tld/releases/tag/1.0.31
[1.0.32]: https://github.com/haraka/haraka-tld/releases/tag/1.0.31
[1.0.34]: https://github.com/haraka/haraka-tld/releases/tag/1.0.34
[1.1.0]: https://github.com/haraka/haraka-tld/releases/tag/v1.1.0
[1.1.1]: https://github.com/haraka/haraka-tld/releases/tag/v1.1.1
[1.1.2]: https://github.com/haraka/haraka-tld/releases/tag/v1.1.2
[1.2.0]: https://github.com/haraka/haraka-tld/releases/tag/v1.2.0
[1.2.1]: https://github.com/haraka/haraka-tld/releases/tag/v1.2.1
[1.2.2]: https://github.com/haraka/haraka-tld/releases/tag/v1.2.2
[1.2.3]: https://github.com/haraka/haraka-tld/releases/tag/v1.2.3
[1.2.4]: https://github.com/haraka/haraka-tld/releases/tag/v1.2.4
[1.2.8]: https://github.com/haraka/haraka-tld/releases/tag/v1.2.8
[1.3.0]: https://github.com/haraka/haraka-tld/releases/tag/v1.3.0
[1.3.1]: https://github.com/haraka/haraka-tld/releases/tag/v1.3.1
[1.3.2]: https://github.com/haraka/haraka-tld/releases/tag/v1.3.2
[1.3.3]: https://github.com/haraka/haraka-tld/releases/tag/v1.3.3
[1.3.4]: https://github.com/haraka/haraka-tld/releases/tag/v1.3.4
[1.3.5]: https://github.com/haraka/haraka-tld/releases/tag/v1.3.5
[1.3.6]: https://github.com/haraka/haraka-tld/releases/tag/v1.3.6
[1.3.7]: https://github.com/haraka/haraka-tld/releases/tag/v1.3.7
[2.0.0]: https://github.com/haraka/haraka-tld/releases/tag/v2.0.0
[2.0.1]: https://github.com/haraka/haraka-tld/releases/tag/v2.0.1
[2.1.0]: https://github.com/haraka/haraka-tld/releases/tag/v2.1.0
[2.1.1]: https://github.com/haraka/haraka-tld/releases/tag/v2.1.1
