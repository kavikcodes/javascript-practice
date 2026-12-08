

 export function isDivisiable(num:number){
 
  if(!Number.isFinite(num))
   throw new RangeError("Input must be finite");
  
  if(num < 3)
   throw new TypeError("Number should greater than equal 3");
  
  return num % 3 === 0 && num % 5 === 0 ? "BOTH" : 
         num % 3 === 0 ? "THREE" : "FIVE"
 }