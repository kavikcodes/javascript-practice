import { isFindStudentGrade } from "./student-grade"


test("GRADE", () => {
 expect(isFindStudentGrade(98)).toBe("A"); 
 expect(isFindStudentGrade(85)).toBe("B"); 
 expect(isFindStudentGrade(67)).toBe("C"); 
 expect(isFindStudentGrade(52)).toBe("D"); 
 expect(isFindStudentGrade(21)).toBe("F"); 
 expect(isFindStudentGrade("")).toBe("NOT GRADE FOR SCORE"); 
 expect(isFindStudentGrade([])).toBe("NOT GRADE FOR SCORE"); 
})

test("ERROR", () => {
 expect(() => isFindStudentGrade(101)).toThrow(TypeError);  
 expect(() => isFindStudentGrade(-1)).toThrow(TypeError);  
 expect(() => isFindStudentGrade(Infinity)).toThrow(RangeError);  
 expect(() => isFindStudentGrade(-Infinity)).toThrow(RangeError);  
 expect(() => isFindStudentGrade(NaN)).toThrow(RangeError);  
 expect(() => isFindStudentGrade({})).toThrow(RangeError);  
 expect(() => isFindStudentGrade(undefined)).toThrow(RangeError);  
})