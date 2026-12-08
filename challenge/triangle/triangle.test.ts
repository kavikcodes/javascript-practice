import { findTringle } from "./triangle.ts"


test("TRIANGLE", () => {
 expect(findTringle(1, 2, 3)).toBe(false); 
 expect(findTringle(4, 5, 6)).toBe(true); 
})

test("ERROR", () =>{
 expect(() => findTringle(NaN, 3, 1)).toThrow(RangeError);
 expect(() => findTringle(Infinity, 3, 1)).toThrow(RangeError);
})