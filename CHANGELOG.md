# Changelog

All notable changes to this project are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-06-22

### Added

- `parse(input, options?)` — query string → object. Ignores a leading `?`/`#`,
  decodes percent-encoding and `+`, collapses repeated keys, and supports
  `arrayFormat` of `none` / `bracket` / `index` / `comma`, plus optional
  `parseNumbers` and `parseBooleans` coercion.
- `stringify(object, options?)` — object → query string. Supports the same
  `arrayFormat` options, `sort`, and `skipNull`; drops `undefined` and emits
  `null` as a bare key.
- ESM + CJS builds, types, and CI across Node 18 / 20 / 22.
