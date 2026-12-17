import { sumOfEven } from "./sum-of-even"


 test("SUM OF EVEN", ()=> {
  expect(sumOfEven(2)).toBe(2);
  expect(sumOfEven(4)).toBe(6);
  expect(sumOfEven(10)).toBe(30);
  expect(sumOfEven(100)).toBe(2550);
  expect(sumOfEven("10")).toBe(30);
 });

 test("ODD N - ignores the last odd number", ()=> {
  expect(sumOfEven(1)).toBe(0);
  expect(sumOfEven(7)).toBe(12);
  expect(sumOfEven(11)).toBe(30);
 });

 test("ZERO", ()=> {
  expect(sumOfEven(0)).toBe(0);
 });

 test("ERROR - not a valid integer", ()=> {
  expect(()=> sumOfEven(NaN)).toThrow(TypeError);
  expect(()=> sumOfEven(Infinity)).toThrow(TypeError);
  expect(()=> sumOfEven(-Infinity)).toThrow(TypeError);
  expect(()=> sumOfEven(2.5)).toThrow(TypeError);
  expect(()=> sumOfEven("abc")).toThrow(TypeError);
 });

 test("ERROR - negative number", ()=> {
  expect(()=> sumOfEven(-1)).toThrow(RangeError);
  expect(()=> sumOfEven(-10)).toThrow(RangeError);
 });
