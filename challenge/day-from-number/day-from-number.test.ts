import { findDay } from "./day-from-number.ts"


test("DAYS", () => {
 expect(findDay(1)).toBe("MONDAY");  
 expect(findDay(2)).toBe("TUESDAY");  
 expect(findDay(3)).toBe("WEDNESDAY");  
 expect(findDay(4)).toBe("THURSDAY");  
 expect(findDay(5)).toBe("FRIDAY");  
 expect(findDay(6)).toBe("SATURDAY");  
 expect(findDay(7)).toBe("SUNDAY");  
 expect(findDay(9)).toBe("NOT VALID DAY");  
})

test("ERROR", ()=> {
 expect(() => findDay(NaN)).toThrow(TypeError) 
 expect(() => findDay(102020)).toThrow(TypeError) 
})