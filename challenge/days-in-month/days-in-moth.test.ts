import { findDaysInMonth } from "./days-in-month.ts"


  test("DAYS-IN-MONTHS", () => {
   expect(findDaysInMonth(1, 2013)).toBe(31);
   expect(findDaysInMonth(2, 2013)).toBe(28);
   expect(findDaysInMonth(2, 2012)).toBe(29);
  });

  test("ERROR", () => {
   expect(() => findDaysInMonth(Infinity, 2101)).toThrow(RangeError);
   expect(() => findDaysInMonth(1, -Infinity)).toThrow(RangeError);
   expect(() => findDaysInMonth(10, 1950)).toThrow(TypeError);
   expect(() => findDaysInMonth(NaN, 2012)).toThrow(RangeError);
  })
  