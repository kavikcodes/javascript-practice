import { findLeapYear } from "./leap-year"


test("LEAP YEAR", () => {
 expect(findLeapYear(2020)).toBe("LEAP YEAR")  
 expect(findLeapYear(2016)).toBe("LEAP YEAR")  
 expect(findLeapYear(2000)).toBe("LEAP YEAR")  
 expect(findLeapYear(2024)).toBe("LEAP YEAR")  
})

test("NOT LEAP YEAR", () => {
 expect(findLeapYear(2021)).toBe("NOT LEAP YEAR")  
 expect(findLeapYear(2015)).toBe("NOT LEAP YEAR")  
 expect(findLeapYear(2002)).toBe("NOT LEAP YEAR")  
 expect(findLeapYear(2023)).toBe("NOT LEAP YEAR")  
})

test("ERROR", () => {
 expect(() => findLeapYear(Infinity)).toThrow(RangeError);
 expect(() => findLeapYear(-Infinity)).toThrow(RangeError);
 expect(() => findLeapYear(1950)).toThrow(TypeError);
 expect(() => findLeapYear(NaN)).toThrow(RangeError);
})

test("NOT VALID YEAR", () => {
 expect(() => findLeapYear(2010.12)).toThrow(TypeError); 
 expect(() => findLeapYear(20141)).toThrow(TypeError); 
 expect(() => findLeapYear("20001")).toThrow(TypeError); 
 expect(() => findLeapYear("79800")).toThrow(TypeError) 
})