import { isShoppingDiscount } from "./shoping-discount.ts"


test("NO DISCOUNT (below 1000)", () => {
  expect(isShoppingDiscount(0, false)).toBe(0);
  expect(isShoppingDiscount(500, false)).toBe(500);
  expect(isShoppingDiscount(999, false)).toBe(999);
});

test("5% DISCOUNT (1000 - 1999)", () => {
  expect(isShoppingDiscount(1000, false)).toBe(950);
  expect(isShoppingDiscount(1500, false)).toBe(1425);
});

test("10% DISCOUNT (2000 - 4999)", () => {
  expect(isShoppingDiscount(2000, false)).toBe(1800);
  expect(isShoppingDiscount(4000, false)).toBe(3600);
  expect(isShoppingDiscount(4999, false)).toBeCloseTo(4499.1);
});

test("20% DISCOUNT (5000 and above)", () => {
  expect(isShoppingDiscount(5000, false)).toBe(4000);
  expect(isShoppingDiscount(10000, false)).toBe(8000);
});

test("MEMBER EXTRA 5% DISCOUNT", () => {
  expect(isShoppingDiscount(0, true)).toBe(0);
  expect(isShoppingDiscount(500, true)).toBe(475);
  expect(isShoppingDiscount(1000, true)).toBe(900);
  expect(isShoppingDiscount(2000, true)).toBe(1700);
  expect(isShoppingDiscount(5000, true)).toBe(3750);
  expect(isShoppingDiscount(10000, true)).toBe(7500);
});

test("NUMERIC STRING AMOUNT", () => {
  expect(isShoppingDiscount("2000", false)).toBe(1800);
  expect(isShoppingDiscount("5000", true)).toBe(3750);
});

test("ERROR", () => {
  expect(() => isShoppingDiscount(Infinity, false)).toThrow(TypeError);
  expect(() => isShoppingDiscount(NaN, false)).toThrow(TypeError);
  expect(() => isShoppingDiscount("abc", false)).toThrow(TypeError);
  expect(() => isShoppingDiscount(100.5, false)).toThrow(TypeError);
  expect(() => isShoppingDiscount(-1, false)).toThrow(RangeError);
  expect(() => isShoppingDiscount(1000, "true")).toThrow(TypeError);
  expect(() => isShoppingDiscount(1000, 1)).toThrow(TypeError);
  expect(() => isShoppingDiscount(1000, undefined)).toThrow(TypeError);
});
