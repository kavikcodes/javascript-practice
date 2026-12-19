import { reverseNumber } from "./reverse-number";


 test("REVERSE NUMBER", ()=> {
  expect(reverseNumber(12)).toBe(21);
  expect(reverseNumber(123)).toBe(321);
  expect(reverseNumber(98765)).toBe(56789);
 });

 test("SINGLE DIGIT", ()=> {
  expect(reverseNumber(1)).toBe(1);
  expect(reverseNumber(7)).toBe(7);
  expect(reverseNumber(9)).toBe(9);
 });

 test("PALINDROME - same both ways", ()=> {
  expect(reverseNumber(11)).toBe(11);
  expect(reverseNumber(121)).toBe(121);
  expect(reverseNumber(12321)).toBe(12321);
 });

 test("TRAILING ZEROS - dropped after reverse", ()=> {
  expect(reverseNumber(10)).toBe(1);
  expect(reverseNumber(120)).toBe(21);
  expect(reverseNumber(1000)).toBe(1);
 });

 test("ZEROS INSIDE THE NUMBER", ()=> {
  expect(reverseNumber(101)).toBe(101);
  expect(reverseNumber(1002)).toBe(2001);
  expect(reverseNumber(9005)).toBe(5009);
 });

 test("ZERO", ()=> {
  expect(reverseNumber(0)).toBe(0);
  expect(reverseNumber(-0)).toBe(0);
 });

 test("NEGATIVE NUMBERS - sign is kept", ()=> {
  expect(reverseNumber(-7)).toBe(-7);
  expect(reverseNumber(-12)).toBe(-21);
  expect(reverseNumber(-120)).toBe(-21);
  expect(reverseNumber(-12345)).toBe(-54321);
 });

 test("LARGEST SAFE INTEGER", ()=> {
  // 9007199254740991 -> 1990474529917009
  expect(reverseNumber(Number.MAX_SAFE_INTEGER)).toBe(1990474529917009);
  expect(reverseNumber(-Number.MAX_SAFE_INTEGER)).toBe(-1990474529917009);
 });

 test("ERROR - not a number", ()=> {
  expect(()=> reverseNumber("123")).toThrow(TypeError);
  expect(()=> reverseNumber(null)).toThrow(TypeError);
  expect(()=> reverseNumber(undefined)).toThrow(TypeError);
  expect(()=> reverseNumber(true)).toThrow(TypeError);
  expect(()=> reverseNumber([1, 2])).toThrow(TypeError);
  expect(()=> reverseNumber(10n)).toThrow(TypeError);
 });

 test("ERROR - not finite", ()=> {
  expect(()=> reverseNumber(NaN)).toThrow(TypeError);
  expect(()=> reverseNumber(Infinity)).toThrow(TypeError);
  expect(()=> reverseNumber(-Infinity)).toThrow(TypeError);
 });

 test("ERROR - not an integer", ()=> {
  expect(()=> reverseNumber(12.5)).toThrow(TypeError);
  expect(()=> reverseNumber(-0.1)).toThrow(TypeError);
 });

 test("ERROR - input not a safe integer", ()=> {
  expect(()=> reverseNumber(Number.MAX_SAFE_INTEGER + 1)).toThrow(RangeError);
  expect(()=> reverseNumber(-Number.MAX_SAFE_INTEGER - 1)).toThrow(RangeError);
  expect(()=> reverseNumber(1e21)).toThrow(RangeError);
 });

 test("ERROR - reversed result not a safe integer", ()=> {
  // 1999999999999999 is safe, but 9999999999999991 is not
  expect(()=> reverseNumber(1999999999999999)).toThrow(RangeError);
  expect(()=> reverseNumber(-1999999999999999)).toThrow(RangeError);
 });
