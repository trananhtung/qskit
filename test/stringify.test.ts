import { describe, it, expect } from "vitest";
import { stringify, parse } from "../src/index.js";

describe("stringify — basics", () => {
  it("serializes scalars", () => {
    expect(stringify({ a: 1, b: "x", c: true })).toBe("a=1&b=x&c=true");
  });

  it("encodes keys and values", () => {
    expect(stringify({ "a b": "c&d" })).toBe("a%20b=c%26d");
  });

  it("skips undefined; null becomes a bare key", () => {
    expect(stringify({ a: 1, b: undefined })).toBe("a=1");
    expect(stringify({ a: null })).toBe("a");
    expect(stringify({ a: null }, { skipNull: true })).toBe("");
  });

  it("sorts keys when asked", () => {
    expect(stringify({ c: 3, a: 1, b: 2 }, { sort: true })).toBe("a=1&b=2&c=3");
  });
});

describe("stringify — arrays", () => {
  it("repeats keys by default", () => {
    expect(stringify({ ids: [1, 2] })).toBe("ids=1&ids=2");
  });

  it("bracket / index / comma formats", () => {
    expect(stringify({ ids: [1, 2] }, { arrayFormat: "bracket" })).toBe("ids[]=1&ids[]=2");
    expect(stringify({ ids: [1, 2] }, { arrayFormat: "index" })).toBe("ids[0]=1&ids[1]=2");
    expect(stringify({ ids: [1, 2] }, { arrayFormat: "comma" })).toBe("ids=1,2");
  });

  it("omits empty arrays", () => {
    expect(stringify({ a: [], b: 1 })).toBe("b=1");
  });

  it("filters null array members with skipNull", () => {
    expect(stringify({ a: [1, null, 2] }, { skipNull: true })).toBe("a=1&a=2");
  });
});

describe("round-trip", () => {
  it("parse(stringify(x)) recovers the data", () => {
    const obj = { name: "José", tags: ["a", "b"], page: "2" };
    const round = parse(stringify(obj, { arrayFormat: "bracket" }), { arrayFormat: "bracket" });
    expect(round).toEqual(obj);
  });

  it("round-trips with comma format and number coercion", () => {
    const qs = stringify({ ids: [1, 2, 3] }, { arrayFormat: "comma" });
    expect(parse(qs, { arrayFormat: "comma", parseNumbers: true })).toEqual({
      ids: [1, 2, 3],
    });
  });
});
