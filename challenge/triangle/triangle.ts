

export function findTringle(a:number, b:number, c:number):boolean{
 
  if(typeof a !== 'number' || typeof b !== 'number' || typeof c !== 'number')
   throw new TypeError("Input must be number");

  if(!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c))
   throw new RangeError("Input must be finite");

  if(!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(c))
   throw new TypeError("Input must be integer");

   if (a <= 0 || b <= 0 || c <= 0) {
    throw new RangeError("Triangle sides must be positive");
  }

  return a + b > c && b + c > a && c + a > b ? true : false
  
}