import { isConvertTemp } from "./temp-converter"


 test("Celsius to Fahrenheit", () => {
  expect(isConvertTemp(0, 'C')).toBe(32);
  expect(isConvertTemp(100, 'C')).toBe(212);
  expect(isConvertTemp(-40, 'C')).toBe(-40);
  expect(isConvertTemp(37, 'C')).toBeCloseTo(98.6);
 })

 test("Fahrenheit to Celsius", () => {
  expect(isConvertTemp(32, 'F')).toBe(0);
  expect(isConvertTemp(212, 'F')).toBe(100);
  expect(isConvertTemp(-40, 'F')).toBe(-40);
  expect(isConvertTemp(100, 'F')).toBeCloseTo(37.78, 2);
 })

 test("Invalid unit", () => {
  expect(isConvertTemp(10, 'K')).toBe('Invalid unit');
  expect(isConvertTemp(10, 'c')).toBe('Invalid unit');
  expect(isConvertTemp(10, '')).toBe('Invalid unit');
 })

 test("ERROR", () => {
  expect(() => isConvertTemp('10', 'C')).toThrow(TypeError);
  expect(() => isConvertTemp(null, 'F')).toThrow(TypeError);
  expect(() => isConvertTemp(Infinity, 'C')).toThrow(RangeError);
  expect(() => isConvertTemp(NaN, 'F')).toThrow(RangeError);
 })
