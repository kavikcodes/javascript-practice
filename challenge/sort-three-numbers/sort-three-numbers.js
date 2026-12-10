

 export function findSortThreeNumber(a, b, c){
  
  if(typeof a !== 'number' || typeof b !== 'number' || typeof c !== 'number')
   throw new TypeError("Inputs must be number");

  if(!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c))
   throw new RangeError("Inputs is not finite");
  
  let z;
   
   if(a > b) {z = a; a = b; b = z};
   if(b > c) {z = b; b = c; c = z};
   if(a > b) {z = a; a = b; b = z};
   
   return [a, b, c]
 }