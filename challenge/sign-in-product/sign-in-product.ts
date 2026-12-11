

export function signInProduct(a:number, b:number, c:number):string{ 
 
 for (const n of [a, b, c]) {
    if (typeof n !== "number" || !Number.isFinite(n)) {
      throw new TypeError("Input is not a valid number");
    }
  }
 
 if(a === 0 || b === 0 || c === 0)
  return "Zero";

 const negativeCount = [a, b, c].filter((n) => n < 0).length;

 return negativeCount % 2 === 0 ? "Positive" : "Negative";

}
