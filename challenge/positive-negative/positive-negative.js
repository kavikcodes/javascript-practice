

export function checkPositiveNegative(num){

 if(!Number.isFinite(num))
  throw new TypeError("Input should a valid number") 
 
 if(!Number.isInteger(Number(num)))
  throw new TypeError("Input should be a integer");

 return Number(num) === 0 ? "ZERO" : Number(num) > 0 ? "POSITIVE" : "NEGATIVE"
}