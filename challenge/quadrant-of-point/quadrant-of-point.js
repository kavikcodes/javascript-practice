

export function findQuadrantOfPoint(x, y){
 
  if(typeof x !== 'number' || typeof y !== 'number')
    throw new TypeError("Points must be number");

  if(!Number.isFinite(x) || !Number.isFinite(y))
    throw new RangeError("Points must be finite");

  return x === 0 && y === 0  ? "ORIGIN" :
         x === 0 ? "Y-AXIS" : y === 0 ? "X-AXIS" : 
         x > 0 && y > 0 ? "Q1" : 
         x < 0 && y > 0 ? "Q2" :
         x < 0 && y < 0 ? "Q3" : "Q4"  
}