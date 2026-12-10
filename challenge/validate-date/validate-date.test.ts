import { validateDate } from "./validate-date.ts"


  test("VALID-DATE", () => {
   expect(validateDate(15, 6, 2024)).toBe(true);
   expect(validateDate(31, 1, 2023)).toBe(true);
   expect(validateDate(30, 4, 2023)).toBe(true);
   expect(validateDate(31, 12, 1999)).toBe(true);
   expect(validateDate(1, 1, 1960)).toBe(true);
   expect(validateDate(28, 2, 2023)).toBe(true);
   expect(validateDate("15", "6", "2024")).toBe(true);
  });

  test("LEAP-YEAR", () => {
   expect(validateDate(29, 2, 2024)).toBe(true);
   expect(validateDate(29, 2, 2000)).toBe(true);
   expect(validateDate(29, 2, 2023)).toBe(false);
   expect(validateDate(29, 2, 2100)).toBe(false);
   expect(validateDate(30, 2, 2024)).toBe(false);
  });

  test("INVALID-DATE", () => {
   expect(validateDate(31, 4, 2023)).toBe(false);
   expect(validateDate(31, 6, 2023)).toBe(false);
   expect(validateDate(31, 9, 2023)).toBe(false);
   expect(validateDate(31, 11, 2023)).toBe(false);
  });

  test("ERROR-DAY", () => {
   expect(() => validateDate(0, 1, 2023)).toThrow(TypeError);
   expect(() => validateDate(32, 1, 2023)).toThrow(TypeError);
   expect(() => validateDate(1.5, 1, 2023)).toThrow(TypeError);
   expect(() => validateDate(NaN, 1, 2023)).toThrow(RangeError);
   expect(() => validateDate(Infinity, 1, 2023)).toThrow(RangeError);
   expect(() => validateDate("abc", 1, 2023)).toThrow(RangeError);
  });

  test("ERROR-MONTH", () => {
   expect(() => validateDate(1, 0, 2023)).toThrow(TypeError);
   expect(() => validateDate(1, 13, 2023)).toThrow(TypeError);
   expect(() => validateDate(1, NaN, 2023)).toThrow(RangeError);
   expect(() => validateDate(1, -Infinity, 2023)).toThrow(RangeError);
  });

  test("ERROR-YEAR", () => {
   expect(() => validateDate(1, 1, 1959)).toThrow(TypeError);
   expect(() => validateDate(1, 1, 99)).toThrow(TypeError);
   expect(() => validateDate(1, 1, 2024.5)).toThrow(TypeError);
   expect(() => validateDate(1, 1, NaN)).toThrow(RangeError);
   expect(() => validateDate(1, 1, Infinity)).toThrow(RangeError);
  });
