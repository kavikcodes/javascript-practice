import { simpleCalculator } from "./simple-calculator"


test("RESULT", () => {
 expect(simpleCalculator(10, 30, '+')).toBe(40);  
 expect(simpleCalculator(40, 30, '-')).toBe(10);  
 expect(simpleCalculator(10, 4,  '*')).toBe(40);  
 expect(simpleCalculator(10, 10, '/')).toBe(1);  
 expect(simpleCalculator(10, 10, '%')).toBe(0);  
 expect(simpleCalculator(6,  6, '?')).toBe("Invalid Operator");  
 expect(simpleCalculator(43, NaN, "*")).toBe(NaN);  
})

test("ERROR", () => {
 expect(() => simpleCalculator("10", 10, "*")).toThrow(TypeError);   
 expect(() => simpleCalculator(Infinity, 10, "*")).toThrow(RangeError);   
 expect(() => simpleCalculator(43, "", "*")).toThrow(TypeError);   
//  expect(() => simpleCalculator(43, NaN, "*")).toBe(NaN);   
})