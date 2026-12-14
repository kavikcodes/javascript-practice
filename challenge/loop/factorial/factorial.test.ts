import { findFactorial } from "./factorial.ts"


 test("FACTORIAL", ()=> {
  expect(findFactorial(1)).toBe(1);
  expect(findFactorial(2)).toBe(2);
  expect(findFactorial(3)).toBe(6);
  expect(findFactorial(5)).toBe(120);
  expect(findFactorial(10)).toBe(3628800);
  expect(findFactorial(12)).toBe(479001600);
 });

 test("ZERO", ()=> {
  expect(findFactorial(0)).toBe(1);
 });

 test("ERROR - not a valid integer", ()=> {
  expect(()=> findFactorial(NaN)).toThrow(TypeError);
  expect(()=> findFactorial(Infinity)).toThrow(TypeError);
  expect(()=> findFactorial(-Infinity)).toThrow(TypeError);
  expect(()=> findFactorial(2.5)).toThrow(TypeError);
 });

 test("ERROR - negative number", ()=> {
  expect(()=> findFactorial(-1)).toThrow(RangeError);
  expect(()=> findFactorial(-5)).toThrow(RangeError);
 });
