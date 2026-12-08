import { findTriangleType } from "./triangle-type"

test("TRIANGLE TYPE", () => {
 expect(findTriangleType(10, 20, 12)).toBe("Scalene");  
 expect(findTriangleType(30, 30, 30)).toBe("Equilateral");  
 expect(findTriangleType(30, 30, 10)).toBe("Isosceles");  
 expect(findTriangleType(10, 11, 12)).toBe("Scalene");  
})

test('ERROR', () => {
 expect(() => findTriangleType("10", "20", "50")).toThrow(TypeError);  
 expect(() => findTriangleType(7, null, 80)).toThrow(TypeError);  
 expect(() => findTriangleType(89, -1, 11)).toThrow(TypeError);  
 expect(() => findTriangleType(10, 20, Infinity)).toThrow(RangeError);  
 expect(() => findTriangleType(10, 20, NaN)).toThrow(RangeError);  
})