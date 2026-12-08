import { findTringle } from "./triangle"


test("TRIANGLE", () => {
 expect(findTringle(1, 2, 3)).toBe(false); 
 expect(findTringle(4, 5, 6)).toBe(true); 
})

test("ERROR", () =>{
 expect(() => findTringle(NaN, 3, 1)).toThrow(RangeError);
 expect(() => findTringle([], 3, 1)).toThrow(TypeError);
 expect(() => findTringle(9, {}, 21)).toThrow(TypeError);
})