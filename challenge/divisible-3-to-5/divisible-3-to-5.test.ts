import { isDivisiable } from "./divisible-3-to-5.ts"


test("DIVISIABLE", () => {
 expect(isDivisiable(10)).toBe("FIVE");
 expect(isDivisiable(12)).toBe("THREE");
 expect(isDivisiable(25)).toBe("FIVE");
 expect(isDivisiable(30)).toBe("BOTH");
 expect(isDivisiable(3)).toBe("THREE");
})

test("ERROR", () => {
 expect(()=> isDivisiable(Infinity)).toThrow(RangeError);  
 expect(()=> isDivisiable(NaN)).toThrow(RangeError);  
 expect(()=> isDivisiable(1)).toThrow(TypeError);  
})