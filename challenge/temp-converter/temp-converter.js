

export function isConvertTemp(value, unit){

  if(typeof value !== 'number')
    throw new TypeError("Input must be number");

  if(!Number.isFinite(value))
    throw new RangeError("Input must be finite");

  if (unit === 'C') return (value * 9) / 5 + 32;
  else if (unit === 'F') return ((value - 32) * 5) / 9;
  else return 'Invalid unit';
 }
