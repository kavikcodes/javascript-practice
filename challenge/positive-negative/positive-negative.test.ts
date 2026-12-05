
import { checkPositiveNegative } from "./positive-negative.ts";

test("ZERO", () => {
 expect(checkPositiveNegative(0)).toBe("ZERO"); 
});

test("POSITIVE", ()=> {
 expect(checkPositiveNegative(10)).toBe("POSITIVE");  
 expect(checkPositiveNegative(89)).toBe("POSITIVE");  
 expect(checkPositiveNegative(15)).toBe("POSITIVE");  
 expect(checkPositiveNegative(16)).toBe("POSITIVE");  
})

test("NEGATIVE", ()=> {
 expect(checkPositiveNegative(-1)).toBe("NEGATIVE");  
 expect(checkPositiveNegative(-76)).toBe("NEGATIVE");  
 expect(checkPositiveNegative(-43)).toBe("NEGATIVE");  
 expect(checkPositiveNegative(-32)).toBe("NEGATIVE");  
})

test("ERROR", ()=> {
 expect(() => checkPositiveNegative(NaN)).toThrow(TypeError);  
})

