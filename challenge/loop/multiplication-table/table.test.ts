import { table } from "./table.ts";

// PRACTICE: some tests in this file are WRONG on purpose.
// Fix the TESTS, not table.ts.
//   - 2 mistakes are TYPE errors (red squiggle in VS Code)
//     Jest will NOT show these (it skips type-checking here). Check with:
//     pnpm exec tsc --noEmit
//   - 3 mistakes make a test FAIL when you run it
// Run: pnpm test -- multiplication-table/table.test.ts

test("table of 3 - full output", () => {
  const expected = [
    "1 x 3 = 3",
    "2 x 3 = 6",
    "3 x 3 = 9",
    "4 x 3 = 12",
    "5 x 3 = 15",
    "6 x 3 = 18",
    "7 x 3 = 21",
    "8 x 3 = 24",
    "9 x 3 = 27",
    "10 x 3 = 30",
  ].join("\n");

  expect(table(3)).toBe(expected);
});

test("table of 10 - last line", () => {
  expect(table(10).split("\n")[9]).toBe("10 x 10 = 100");
});

test("table of 1 - result type", () => {
  expect(table(1)).toEqual([
    "1 x 1 = 1" ,
    "2 x 1 = 2",
    "3 x 1 = 3",
    "4 x 1 = 4",
    "5 x 1 = 5",
    "6 x 1 = 6",
    "7 x 1 = 7",
    "8 x 1 = 8",
    "9 x 1 = 9",
    "10 x 1 = 10"
  ].join("\n"));
});

test("first line of 6", () => {
  const first: string = table(6).split("\n")[0] || '';
  expect(first).toBe("1 x 6 = 6");
});

test("ZERO and NEGATIVE", () => {
  expect(table(0).split("\n")[4]).toBe("5 x 0 = 0");
  expect(table(-4).split("\n")[1]).toBe("2 x -4 = -8");
});

test("ERROR - error message for decimals", () => {
  expect(() => table(-2.5)).toThrow(RangeError);
});

// test("ERROR - too big", () => {
//   expect(() => table(Number.MAX_SAFE_INTEGER)).not.toThrow();
//   expect(() => table(Number.MAX_SAFE_INTEGER)).toThrow("outside the safe range");
// });
