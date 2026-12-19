import { countDigits } from "./count-digits";


 test("COUNT DIGITS", ()=> {
  expect(countDigits(5)).toBe(1);
  expect(countDigits(42)).toBe(2);
  expect(countDigits(123)).toBe(3);
  expect(countDigits(1000)).toBe(4);
  expect(countDigits(98765)).toBe(5);
 });

 test("BOUNDARIES - 9/10, 99/100", ()=> {
  expect(countDigits(9)).toBe(1);
  expect(countDigits(10)).toBe(2);
  expect(countDigits(99)).toBe(2);
  expect(countDigits(100)).toBe(3);
 });

 test("ZERO", ()=> {
  expect(countDigits(0)).toBe(1);
  expect(countDigits(-0)).toBe(1);
 });

 test("NEGATIVE NUMBERS - sign is not a digit", ()=> {
  expect(countDigits(-7)).toBe(1);
  expect(countDigits(-42)).toBe(2);
  expect(countDigits(-12345)).toBe(5);
 });

 test("LARGEST SAFE INTEGER", ()=> {
  expect(countDigits(Number.MAX_SAFE_INTEGER)).toBe(16);
  expect(countDigits(-Number.MAX_SAFE_INTEGER)).toBe(16);
 });

 test("ERROR - not a number", ()=> {
  expect(()=> countDigits("123")).toThrow(TypeError);
  expect(()=> countDigits(null)).toThrow(TypeError);
  expect(()=> countDigits(undefined)).toThrow(TypeError);
  expect(()=> countDigits(true)).toThrow(TypeError);
  expect(()=> countDigits([1, 2])).toThrow(TypeError);
  expect(()=> countDigits(10n)).toThrow(TypeError);
 });

 test("ERROR - not finite", ()=> {
  expect(()=> countDigits(NaN)).toThrow(TypeError);
  expect(()=> countDigits(Infinity)).toThrow(TypeError);
  expect(()=> countDigits(-Infinity)).toThrow(TypeError);
 });

 test("ERROR - not an integer", ()=> {
  expect(()=> countDigits(12.5)).toThrow(TypeError);
  expect(()=> countDigits(-0.1)).toThrow(TypeError);
 });

 test("ERROR - not a safe integer", ()=> {
  expect(()=> countDigits(Number.MAX_SAFE_INTEGER + 1)).toThrow(RangeError);
  expect(()=> countDigits(-Number.MAX_SAFE_INTEGER - 1)).toThrow(RangeError);
  expect(()=> countDigits(1e21)).toThrow(RangeError);
 });
