import { findBMICategory } from "./bmi-category.ts"


 test("BMI", () => {
  expect(findBMICategory(50, 1.75)).toBe("Under Weight");
  expect(findBMICategory(68, 1.75)).toBe("Normal");
  expect(findBMICategory(78, 1.75)).toBe("Over weight");
  expect(findBMICategory(98, 1.75)).toBe("Obese");
 })

 test("ERROR", () => {
  expect(() => findBMICategory(0, 1.23)).toThrow(TypeError); 
  expect(() => findBMICategory(10, 0.2)).toThrow(TypeError); 
  expect(() => findBMICategory(Infinity, 0.2)).toThrow(RangeError); 
  expect(() => findBMICategory(20, NaN)).toThrow(RangeError); 
 })