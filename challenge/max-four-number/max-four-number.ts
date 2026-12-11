

 export function maxFourNumber(a:number, b:number, c:number, d:number): number {

  for (const n of [a, b, c, d]) {
    if(!Number.isFinite(n))
      throw new RangeError("Inputs must be finite numbers");
  }

  let max = a;
  if (b > max) max = b;
  if (c > max) max = c;
  if (d > max) max = d;

  return max;
 }
