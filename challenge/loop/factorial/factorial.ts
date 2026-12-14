 export function findFactorial(n:number):number {
  const parsed = typeof n === "number" ? n : Number(n);

  if (!Number.isFinite(parsed) || !Number.isInteger(parsed)) {
    throw new TypeError("N must be a valid integer");
  }

  if (parsed < 0) {
    throw new RangeError("N must be non-negative");
  }
  
  let factorial = 1;

  for(let i = 1; i <= parsed; i++){
   factorial *= i;  
  }

  return factorial;
}