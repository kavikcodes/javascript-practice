import { findAgeCategory } from "./age-category"


 test("AGE", ()=> {
  expect(findAgeCategory(10)).toBe("Child"); 
  expect(findAgeCategory(15)).toBe("Teen"); 
  expect(findAgeCategory(23)).toBe("Adult"); 
  expect(findAgeCategory(67)).toBe("Senior"); 
 });

 test("ERROR", ()=> {
  expect(()=> findAgeCategory(Infinity)).toThrow(RangeError);  
  expect(()=> findAgeCategory(NaN)).toThrow(RangeError);  
  expect(()=> findAgeCategory(-1)).toThrow(TypeError);  
  expect(()=> findAgeCategory("12")).toThrow(TypeError);  
 })