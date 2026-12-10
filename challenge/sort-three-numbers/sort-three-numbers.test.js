import { findSortThreeNumber } from "./sort-three-numbers"


test("SORT THREE NUMBERS", () => {
 expect(findSortThreeNumber(10, 30, 20)).toEqual([10, 20, 30]);
 expect(findSortThreeNumber(-10, -120, 20)).toEqual([-120, -10, 20]);
 expect(findSortThreeNumber(40, 10, 20)).toEqual([10, 20, 40]);
 expect(findSortThreeNumber(100, 130, 190)).toEqual([100, 130, 190]);
});

test("ERROR", () => {
  expect(() => findSortThreeNumber(10, Infinity, 20)).toThrow(RangeError); 
  expect(() => findSortThreeNumber(10, 32, NaN)).toThrow(RangeError); 
  expect(() => findSortThreeNumber(10, "120", 20)).toThrow(TypeError); 

 })