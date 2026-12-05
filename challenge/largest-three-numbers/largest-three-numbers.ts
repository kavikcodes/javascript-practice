

export function findLargestThreeNumbers(a:number, b:number, c:number):number {
  
  if(!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c))
    throw new RangeError("Inputs must be finite numbers");
  
  if(!(Number.isInteger(a) && Number.isInteger(b) && Number.isInteger(c)))
    throw new TypeError("Input must be integers");

  if (a <= 0 || b <= 0 || c <= 0)
   throw new TypeError("Numbers should not be negative"); 

 return a > b && a > c ? a : b > c ? b : c ;

}