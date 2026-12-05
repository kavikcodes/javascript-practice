
const Num = (num) => Number(num);

export function findLargestThreeNumbers(a, b, c){
  
  if(!Number.isFinite(Num(a)) || !Number.isFinite(Num(b)) || !Number.isFinite(Num(c)))
    throw new RangeError("Inputs must be finite numbers");
  
  if(!(Number.isInteger(Num(a)) && Number.isInteger(Num(b)) && Number.isInteger(Num(c))))
    throw new TypeError("Input must be integers");

  if (Num(a) <= 0 || Num(b) <= 0 || Num(c) <= 0)
   throw new TypeError("Numbers should not be negative"); 

 return a > b && a > c ? a : b > c ? b : c ;

}