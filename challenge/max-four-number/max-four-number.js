

 export function maxFourNumber(a, b, c, d){

  for (const n of [a, b, c, d]) {
    if(typeof n !== 'number')
      throw new TypeError("Inputs must be numbers");

    if(!Number.isFinite(n))
      throw new RangeError("Inputs must be finite numbers");
  }

  let max = a;
  if (b > max) max = b;
  if (c > max) max = c;
  if (d > max) max = d;

  return max;
 }
