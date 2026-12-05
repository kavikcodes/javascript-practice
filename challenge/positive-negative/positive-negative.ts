
type NumberClassification  = "ZERO" | "POSITIVE" | "NEGATIVE";


export function checkPositiveNegative(num:number):NumberClassification  {

 if(!Number.isFinite(num))
  throw new TypeError("Input should a valid number") 
 
 return num === 0 ? "ZERO" : num > 0 ? "POSITIVE" : "NEGATIVE"
}