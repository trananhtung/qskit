# qskit

[![All Contributors](https://img.shields.io/badge/all_contributors-1-orange.svg?style=flat-square)](#contributors-)

> Tiny, type-safe **query string** parse & stringify — multiple array formats (bracket / index / comma / repeat) and number/boolean coercion. **Zero dependencies**.

[![CI](https://github.com/trananhtung/qskit/actions/workflows/ci.yml/badge.svg)](https://github.com/trananhtung/qskit/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@billdaddy/qskit.svg)](https://www.npmjs.com/package/@billdaddy/qskit)
[![bundle size](https://img.shields.io/bundlephobia/minzip/@billdaddy/qskit)](https://bundlephobia.com/package/@billdaddy/qskit)
[![types](https://img.shields.io/npm/types/@billdaddy/qskit.svg)](https://www.npmjs.com/package/@billdaddy/qskit)
[![license](https://img.shields.io/npm/l/@billdaddy/qskit.svg)](./LICENSE)

`URLSearchParams` is fine until you need arrays as `tags[]=a&tags[]=b`, numbers
that come back as numbers, or stable sorted output. `qskit` gives you `parse` and
`stringify` with the array conventions every backend uses and optional type
coercion — symmetric, predictable, and **zero-dependency**.

```ts
import { parse, stringify } from "@billdaddy/qskit";

parse("a=1&a=2&page=3");          // { a: ["1", "2"], page: "3" }
stringify({ tags: ["x", "y"] });  // "tags=x&tags=y"
```

## Why qskit?

- **Symmetric `parse` / `stringify`.** The same `arrayFormat` round-trips cleanly.
- **Every array convention.** `"none"` (repeat keys), `"bracket"` (`a[]=`),
  `"index"` (`a[0]=`), `"comma"` (`a=1,2`).
- **Optional coercion.** `parseNumbers` and `parseBooleans` turn `"42"`/`"true"`
  into `42`/`true`.
- **Sensible encoding.** Proper percent-encoding, `+` decoded to space, array
  brackets kept readable.
- **Null/undefined handling.** `undefined` is dropped; `null` becomes a bare key
  (or dropped with `skipNull`).
- **Typed & tiny.** Full types, ESM + CJS, zero dependencies.

## Install

```bash
npm install @billdaddy/qskit
# or: pnpm add @billdaddy/qskit  /  yarn add @billdaddy/qskit  /  bun add @billdaddy/qskit
```

## `parse(input, options?)`

```ts
import { parse } from "@billdaddy/qskit";

parse("?a=1&b=2");                 // { a: "1", b: "2" } (leading ?/# ignored)
parse("a=1&a=2");                  // { a: ["1", "2"] }
parse("q=hello+world");            // { q: "hello world" }

parse("ids[]=1&ids[]=2", { arrayFormat: "bracket" }); // { ids: ["1", "2"] }
parse("a[0]=x&a[1]=y", { arrayFormat: "index" });     // { a: ["x", "y"] }
parse("a=1,2,3", { arrayFormat: "comma" });           // { a: ["1", "2", "3"] }

parse("n=42&ok=true", { parseNumbers: true, parseBooleans: true });
// { n: 42, ok: true }
```

```ts
interface ParseOptions {
  arrayFormat?: "none" | "bracket" | "index" | "comma"; // default "none"
  parseNumbers?: boolean;   // default false
  parseBooleans?: boolean;  // default false
}
```

## `stringify(object, options?)`

```ts
import { stringify } from "@billdaddy/qskit";

stringify({ a: 1, b: "x", c: true });              // "a=1&b=x&c=true"
stringify({ ids: [1, 2] });                        // "ids=1&ids=2"
stringify({ ids: [1, 2] }, { arrayFormat: "bracket" }); // "ids[]=1&ids[]=2"
stringify({ ids: [1, 2] }, { arrayFormat: "comma" });   // "ids=1,2"
stringify({ c: 3, a: 1 }, { sort: true });         // "a=1&c=3"
stringify({ a: 1, b: undefined });                 // "a=1"
```

```ts
interface StringifyOptions {
  arrayFormat?: "none" | "bracket" | "index" | "comma"; // default "none"
  sort?: boolean;     // default false
  skipNull?: boolean; // default false (null → bare key)
}
```

## Contributors ✨

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind are welcome — code, docs, bug reports, ideas, reviews! See the [emoji key](https://allcontributors.org/docs/en/emoji-key) for how each contribution is recognized, and open a PR or issue to get involved.

Thanks goes to these wonderful people:

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/trananhtung"><img src="https://avatars.githubusercontent.com/u/30992229?v=4?s=100" width="100px;" alt="Tung Tran"/><br /><sub><b>Tung Tran</b></sub></a><br /><a href="https://github.com/trananhtung/qskit/commits?author=trananhtung" title="Code">💻</a> <a href="#maintenance-trananhtung" title="Maintenance">🚧</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

## License

[MIT](./LICENSE) © Tung Tran
