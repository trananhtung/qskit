/** How arrays are encoded/decoded in a query string. */
export type ArrayFormat = "none" | "bracket" | "index" | "comma";

/** A scalar query value after optional coercion. */
export type Scalar = string | number | boolean | null;

/** A parsed query object. */
export type ParsedQuery = Record<string, Scalar | Scalar[]>;

export interface ParseOptions {
  /**
   * How repeated/array keys are interpreted:
   * - `"none"` (default): repeated keys (`a=1&a=2`) collapse into an array.
   * - `"bracket"`: `a[]=1&a[]=2`.
   * - `"index"`: `a[0]=1&a[1]=2`.
   * - `"comma"`: `a=1,2`.
   */
  arrayFormat?: ArrayFormat;
  /** Coerce numeric strings to numbers. Default `false`. */
  parseNumbers?: boolean;
  /** Coerce `"true"`/`"false"` to booleans. Default `false`. */
  parseBooleans?: boolean;
}

export interface StringifyOptions {
  /** How arrays are encoded. Default `"none"` (repeated keys). */
  arrayFormat?: ArrayFormat;
  /** Sort keys alphabetically for stable output. Default `false`. */
  sort?: boolean;
  /** Omit keys whose value is `null`/`undefined` entirely. Default `false` (null → bare key). */
  skipNull?: boolean;
}
