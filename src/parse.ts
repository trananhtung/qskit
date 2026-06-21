import type { ParseOptions, ParsedQuery, Scalar } from "./types.js";

function decode(value: string): string {
  try {
    return decodeURIComponent(value.replace(/\+/g, " "));
  } catch {
    return value;
  }
}

function coerce(value: string, options: ParseOptions): Scalar {
  if (options.parseBooleans) {
    if (value === "true") return true;
    if (value === "false") return false;
  }
  if (options.parseNumbers && value !== "" && value.trim() !== "") {
    const n = Number(value);
    if (Number.isFinite(n)) return n;
  }
  return value;
}

function push(target: ParsedQuery, key: string, value: Scalar): void {
  const existing = target[key];
  if (existing === undefined) {
    target[key] = value;
  } else if (Array.isArray(existing)) {
    existing.push(value);
  } else {
    target[key] = [existing, value];
  }
}

/**
 * Parse a query string into an object. Leading `?` or `#` is ignored.
 *
 * ```ts
 * parse("a=1&b=2");                              // { a: "1", b: "2" }
 * parse("a=1&a=2");                              // { a: ["1", "2"] }
 * parse("ids[]=1&ids[]=2", { arrayFormat: "bracket" }); // { ids: ["1", "2"] }
 * parse("n=42&ok=true", { parseNumbers: true, parseBooleans: true }); // { n: 42, ok: true }
 * ```
 */
export function parse(input: string, options: ParseOptions = {}): ParsedQuery {
  const result: ParsedQuery = {};
  const query = input.trim().replace(/^[?#]/, "");
  if (query === "") return result;

  const arrayFormat = options.arrayFormat ?? "none";

  for (const pair of query.split("&")) {
    if (pair === "") continue;
    const eq = pair.indexOf("=");
    const rawKey = eq === -1 ? pair : pair.slice(0, eq);
    const rawValue = eq === -1 ? "" : pair.slice(eq + 1);
    let key = decode(rawKey);
    const value = decode(rawValue);

    if (arrayFormat === "bracket" && key.endsWith("[]")) {
      key = key.slice(0, -2);
      pushArray(result, key, coerce(value, options));
      continue;
    }
    if (arrayFormat === "index") {
      const m = /^(.*)\[\d+\]$/.exec(key);
      if (m) {
        pushArray(result, m[1] as string, coerce(value, options));
        continue;
      }
    }
    if (arrayFormat === "comma" && value.includes(",")) {
      result[key] = value.split(",").map((v) => coerce(v, options));
      continue;
    }

    push(result, key, coerce(value, options));
  }
  return result;
}

function pushArray(target: ParsedQuery, key: string, value: Scalar): void {
  const existing = target[key];
  if (Array.isArray(existing)) existing.push(value);
  else target[key] = existing === undefined ? [value] : [existing, value];
}
