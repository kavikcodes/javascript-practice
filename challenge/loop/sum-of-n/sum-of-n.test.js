import { sumOfNumber } from "./sum-of-n"


 test("SUM", ()=> {
  expect(sumOfNumber(1)).toBe(1);
  expect(sumOfNumber(5)).toBe(15);
  expect(sumOfNumber(10)).toBe(55);
  expect(sumOfNumber(100)).toBe(5050);
  expect(sumOfNumber("5")).toBe(15);
 });

 test("ZERO", ()=> {
  expect(sumOfNumber(0)).toBe(0);
 });

 test("ERROR", ()=> {
  expect(()=> sumOfNumber(NaN)).toThrow(TypeError);
  expect(()=> sumOfNumber(Infinity)).toThrow(TypeError);
  expect(()=> sumOfNumber(2.5)).toThrow(TypeError);
  expect(()=> sumOfNumber("abc")).toThrow(TypeError);
 })
