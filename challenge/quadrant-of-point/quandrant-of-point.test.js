import { findQuadrantOfPoint } from "./quadrant-of-point"


test("QUANDRANT OF POINTS", () => {
 expect(findQuadrantOfPoint(10, 10)).toBe("Q1"); 
 expect(findQuadrantOfPoint(-1, 87)).toBe("Q2"); 
 expect(findQuadrantOfPoint(-42,-16)).toBe("Q3"); 
 expect(findQuadrantOfPoint(42,-16)).toBe("Q4"); 
 expect(findQuadrantOfPoint(0, 0)).toBe("ORIGIN"); 
 expect(findQuadrantOfPoint(10, 0)).toBe("X-AXIS"); 
 expect(findQuadrantOfPoint(0, 16)).toBe("Y-AXIS"); 
});

test("ERROR", ()=> {
 expect(()=>findQuadrantOfPoint(Infinity, 10)).toThrow(RangeError);  
 expect(()=>findQuadrantOfPoint(NaN, 32)).toThrow(RangeError);  
 expect(()=>findQuadrantOfPoint("10", 32)).toThrow(TypeError);  
})