import { findTringle } from "../triangle/triangle"


 export function findTriangleType(a, b, c){
  
  if(typeof a !== 'number' || typeof b !== 'number' || typeof c !== 'number')
   throw new TypeError("Input must be number");

  if(!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c))
   throw new RangeError("Input must be infinite");

  if(a < 0 || b < 0 || c < 0)
   throw new TypeError("Input must be positive");

  if(!findTringle(a, b, c)) throw new TypeError("Not a triangle");
  
  return a === b && b === c ? "Equilateral" : 
         a === b || b === c || a === c ? "Isosceles" : 
         "Scalene"
 }