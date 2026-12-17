import { table } from "./table";

// PRACTICE: some tests in this file are WRONG on purpose.
// Fix the TESTS, not table.js.
//   - 5 mistakes make a test FAIL when you run it
//   - 1 mistake PASSES but is still broken (read carefully!)
// Run: pnpm test -- multiplication-table/table.test.js

test("table of 2 - full output", () => {
  expect(table(2)).toBe(
    "1 x 2 = 2\n" +
      "2 x 2 = 4\n" +
      "3 x 2 = 6\n" +
      "4 x 2 = 8\n" +
      "5 x 2 = 10\n" +
      "6 x 2 = 12\n" +
      "7 x 2 = 14\n" +
      "8 x 2 = 16\n" +
      "9 x 2 = 18\n" +
      "10 x 2 = 20"
  );
});

test("table of 5 - third line", () => {
  expect(table(5).split("\n")[2]).toBe("3 x 5 = 15");
});

test("always 10 lines", () => {
  expect(table(2).split("\n").length).toBe(10);
});

test("no trailing newline", () => {
  expect(table(3).endsWith("\n")).toBe(false);
});

test("format has spaces around x and =", () => {
  expect(table(4).split("\n")[0]).toBe("1 x 4 = 4");
});

test("last line of 9", () => {
  expect(table(9).endsWith("10 x 9 = 90"));
});

test("ZERO - every answer is 0", () => {
  const lines = table(0).split("\n");
  expect(lines.length).toBe(10);
  expect(lines.every((line) => line.endsWith("= 0"))).toBe(true);
});

test("NEGATIVE number", () => {
  expect(table(-3).split("\n")[9]).toBe("10 x -3 = -30");
});

test("ERROR - not a number", () => {
  expect(() => table("5")).toThrow(TypeError);
  expect(() => table(null)).toThrow(TypeError);
  expect(() => table(undefined)).toThrow(TypeError);
  expect(() => table()).toThrow(TypeError);
});

test("ERROR - not an integer", () => {
  expect(() => table(2.5)).toThrow(RangeError);
  expect(() => table(NaN)).toThrow(RangeError);
  expect(() => table(Infinity)).toThrow(RangeError);
});

test("ERROR - too big (safe range boundary)", () => {
  const max = Math.floor(Number.MAX_SAFE_INTEGER / 10); // 900719925474099
  expect(() => table(max)).not.toThrow();
  expect(() => table(max + 1)).toThrow(RangeError);
  expect(() => table(-max - 1)).toThrow(RangeError);
});
