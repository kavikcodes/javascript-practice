import { findLargestThreeNumbers } from "./largest-three-numbers.ts"


test("Largest Three Numbers", () => { 
 expect(findLargestThreeNumbers(2, 8, 3)).toBe(8);  
 expect(findLargestThreeNumbers(90, 120, 362)).toBe(362);  
 expect(findLargestThreeNumbers(10, 35, 10)).toBe(35);  
 expect(findLargestThreeNumbers(120, 120, 38)).toBe(120);  
})

test("Error", () => {
 expect(() => findLargestThreeNumbers(-1, -4, 6)).toThrow(TypeError);  
 expect(() => findLargestThreeNumbers(8, 5, -7)).toThrow(TypeError);  
 expect(() => findLargestThreeNumbers(19, -11, 13)).toThrow(TypeError);  
 expect(() => findLargestThreeNumbers(8.42, -16, 85)).toThrow(TypeError);  
 expect(() => findLargestThreeNumbers(0, 0, 0)).toThrow(TypeError);  
 expect(() => findLargestThreeNumbers(Infinity, 70, 65)).toThrow(RangeError);  
})