import type { StringifyOptions, Scalar } from "./types.js";

function encode(value: string): string {
  return encodeURIComponent(value);
}

function encodeScalar(value: Exclude<Scalar, null>): string {
  return encode(String(value));
}

/**
 * Serialize an object into a query string (no leading `?`). `undefined` values
 * are always skipped; `null` becomes a bare key unless `skipNull` is set.
 *
 * ```ts
 * stringify({ a: 1, b: "x" });                          // "a=1&b=x"
 * stringify({ ids: [1, 2] });                           // "ids=1&ids=2"
 * stringify({ ids: [1, 2] }, { arrayFormat: "bracket" }); // "ids[]=1&ids[]=2"
 * stringify({ ids: [1, 2] }, { arrayFormat: "comma" });   // "ids=1,2"
 * ```
 */
export function stringify(
  input: Record<string, Scalar | Scalar[] | undefined>,
  options: StringifyOptions = {},
): string {
  const { arrayFormat = "none", sort = false, skipNull = false } = options;
  const keys = Object.keys(input);
  if (sort) keys.sort();

  const parts: string[] = [];

  for (const key of keys) {
    const value = input[key];
    if (value === undefined) continue;

    if (value === null) {
      if (!skipNull) parts.push(encode(key));
      continue;
    }

    if (Array.isArray(value)) {
      const items = skipNull ? value.filter((v) => v != null) : value;
      if (items.length === 0) continue;
      parts.push(...stringifyArray(key, items, arrayFormat));
      continue;
    }

    parts.push(`${encode(key)}=${encodeScalar(value)}`);
  }
  return parts.join("&");
}

function stringifyArray(key: string, items: Scalar[], format: StringifyOptions["arrayFormat"]): string[] {
  const encodedKey = encode(key);
  switch (format) {
    case "bracket":
      return items.map((v) => `${encodedKey}[]=${encodeMaybeNull(v)}`);
    case "index":
      return items.map((v, i) => `${encodedKey}[${i}]=${encodeMaybeNull(v)}`);
    case "comma":
      return [`${encodedKey}=${items.map(encodeMaybeNull).join(",")}`];
    default: // "none" — repeat the key
      return items.map((v) => `${encodedKey}=${encodeMaybeNull(v)}`);
  }
}

function encodeMaybeNull(value: Scalar): string {
  return value === null ? "" : encodeScalar(value);
}
