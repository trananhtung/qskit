import { describe, it, expect } from "vitest";
import { parse } from "../src/index.js";

describe("parse — basics", () => {
  it("parses simple pairs", () => {
    expect(parse("a=1&b=2")).toEqual({ a: "1", b: "2" });
  });

  it("strips a leading ? or #", () => {
    expect(parse("?a=1")).toEqual({ a: "1" });
    expect(parse("#a=1")).toEqual({ a: "1" });
  });

  it("handles empty input and empty pairs", () => {
    expect(parse("")).toEqual({});
    expect(parse("?")).toEqual({});
    expect(parse("a=1&&b=2")).toEqual({ a: "1", b: "2" });
  });

  it("decodes percent-encoding and plus as space", () => {
    expect(parse("q=hello+world")).toEqual({ q: "hello world" });
    expect(parse("q=a%26b%3Dc")).toEqual({ q: "a&b=c" });
    expect(parse("name%5B0%5D=x")).toEqual({ "name[0]": "x" });
  });

  it("treats a key with no = as empty string", () => {
    expect(parse("flag")).toEqual({ flag: "" });
    expect(parse("a=")).toEqual({ a: "" });
  });
});

describe("parse — arrays", () => {
  it("collapses repeated keys (default 'none')", () => {
    expect(parse("a=1&a=2&a=3")).toEqual({ a: ["1", "2", "3"] });
  });

  it("bracket format", () => {
    expect(parse("ids[]=1&ids[]=2", { arrayFormat: "bracket" })).toEqual({
      ids: ["1", "2"],
    });
    expect(parse("ids[]=1", { arrayFormat: "bracket" })).toEqual({ ids: ["1"] });
  });

  it("index format", () => {
    expect(parse("a[0]=x&a[1]=y", { arrayFormat: "index" })).toEqual({
      a: ["x", "y"],
    });
  });

  it("comma format", () => {
    expect(parse("a=1,2,3", { arrayFormat: "comma" })).toEqual({
      a: ["1", "2", "3"],
    });
    expect(parse("a=1", { arrayFormat: "comma" })).toEqual({ a: "1" });
  });
});

describe("parse — coercion", () => {
  it("parses numbers when asked", () => {
    expect(parse("n=42&f=3.14&s=hi", { parseNumbers: true })).toEqual({
      n: 42,
      f: 3.14,
      s: "hi",
    });
    expect(parse("blank=", { parseNumbers: true })).toEqual({ blank: "" });
  });

  it("parses booleans when asked", () => {
    expect(parse("ok=true&no=false&x=yes", { parseBooleans: true })).toEqual({
      ok: true,
      no: false,
      x: "yes",
    });
  });

  it("coerces array members too", () => {
    expect(parse("a=1&a=2", { parseNumbers: true })).toEqual({ a: [1, 2] });
  });
});
