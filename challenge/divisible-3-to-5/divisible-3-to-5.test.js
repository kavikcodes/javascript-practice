import { isDivisiable } from "./divisible-3-to-5"


test("DIVISIABLE", () => {
 expect(isDivisiable(10)).toBe("FIVE");
 expect(isDivisiable(12)).toBe("THREE");
 expect(isDivisiable(25)).toBe("FIVE");
 expect(isDivisiable(30)).toBe("BOTH");
})

test("ERROR", () => {
 expect(()=> isDivisiable("10")).toThrow(TypeError);  
 expect(()=> isDivisiable(Infinity)).toThrow(RangeError);  
 expect(()=> isDivisiable(NaN)).toThrow(RangeError);  
 expect(()=> isDivisiable(1)).toThrow(TypeError);  
 expect(()=> isDivisiable(undefined)).toThrow(TypeError);  
})