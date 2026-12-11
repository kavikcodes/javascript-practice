import { maxFourNumber } from "./max-four-number"


 test("Max in each position", () => {
  expect(maxFourNumber(9, 2, 5, 1)).toBe(9);
  expect(maxFourNumber(2, 9, 5, 1)).toBe(9);
  expect(maxFourNumber(2, 5, 9, 1)).toBe(9);
  expect(maxFourNumber(2, 5, 1, 9)).toBe(9);
 })

 test("Negative and mixed numbers", () => {
  expect(maxFourNumber(-4, -1, -8, -3)).toBe(-1);
  expect(maxFourNumber(-10, 0, -5, -2)).toBe(0);
  expect(maxFourNumber(-7, 15, 0, -20)).toBe(15);
 })

 test("Duplicates and equal values", () => {
  expect(maxFourNumber(7, 7, 7, 7)).toBe(7);
  expect(maxFourNumber(3, 8, 8, 1)).toBe(8);
  expect(maxFourNumber(5, 2, 2, 5)).toBe(5);
 })

 test("Decimal numbers", () => {
  expect(maxFourNumber(1.5, 1.25, 1.75, 1.1)).toBe(1.75);
  expect(maxFourNumber(-0.5, -0.1, -0.9, -0.3)).toBe(-0.1);
 })

 test("ERROR", () => {
  expect(() => maxFourNumber('10', 2, 3, 4)).toThrow(TypeError);
  expect(() => maxFourNumber(1, null, 3, 4)).toThrow(TypeError);
  expect(() => maxFourNumber(1, 2, undefined, 4)).toThrow(TypeError);
  expect(() => maxFourNumber(1, 2, 3)).toThrow(TypeError);
  expect(() => maxFourNumber(Infinity, 2, 3, 4)).toThrow(RangeError);
  expect(() => maxFourNumber(1, 2, 3, -Infinity)).toThrow(RangeError);
  expect(() => maxFourNumber(1, NaN, 3, 4)).toThrow(RangeError);
 })
