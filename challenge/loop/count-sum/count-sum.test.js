import { countSum } from "./count-sum";


 test("SUM OF DIGITS", ()=> {
  expect(countSum(5)).toBe(5);
  expect(countSum(42)).toBe(6);
  expect(countSum(123)).toBe(6);
  expect(countSum(9999)).toBe(36);
  expect(countSum(98765)).toBe(35);
 });

 test("ZEROS INSIDE THE NUMBER", ()=> {
  expect(countSum(10)).toBe(1);
  expect(countSum(100)).toBe(1);
  expect(countSum(1001)).toBe(2);
  expect(countSum(90009)).toBe(18);
 });

 test("ZERO", ()=> {
  expect(countSum(0)).toBe(0);
  expect(countSum(-0)).toBe(0);
 });

 test("NEGATIVE NUMBERS - sign is ignored", ()=> {
  expect(countSum(-7)).toBe(7);
  expect(countSum(-42)).toBe(6);
  expect(countSum(-12345)).toBe(15);
 });

 test("LARGEST SAFE INTEGER", ()=> {
  // 9007199254740991 -> 9+0+0+7+1+9+9+2+5+4+7+4+0+9+9+1 = 76
  expect(countSum(Number.MAX_SAFE_INTEGER)).toBe(76);
  expect(countSum(-Number.MAX_SAFE_INTEGER)).toBe(76);
 });

 test("ERROR - not a number", ()=> {
  expect(()=> countSum("123")).toThrow(TypeError);
  expect(()=> countSum(null)).toThrow(TypeError);
  expect(()=> countSum(undefined)).toThrow(TypeError);
  expect(()=> countSum(true)).toThrow(TypeError);
  expect(()=> countSum([1, 2])).toThrow(TypeError);
  expect(()=> countSum(10n)).toThrow(TypeError);
 });

 test("ERROR - not finite", ()=> {
  expect(()=> countSum(NaN)).toThrow(TypeError);
  expect(()=> countSum(Infinity)).toThrow(TypeError);
  expect(()=> countSum(-Infinity)).toThrow(TypeError);
 });

 test("ERROR - not an integer", ()=> {
  expect(()=> countSum(12.5)).toThrow(TypeError);
  expect(()=> countSum(-0.1)).toThrow(TypeError);
 });

 test("ERROR - not a safe integer", ()=> {
  expect(()=> countSum(Number.MAX_SAFE_INTEGER + 1)).toThrow(RangeError);
  expect(()=> countSum(-Number.MAX_SAFE_INTEGER - 1)).toThrow(RangeError);
  expect(()=> countSum(1e21)).toThrow(RangeError);
 });
