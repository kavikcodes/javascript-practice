

export function isYearValidate(year){
 
 const hasYear = Number(year);   
 
 if(!Number.isFinite(hasYear))
  throw new RangeError("Year must be infinite");

 if(!Number.isInteger(hasYear))
  throw new TypeError("Year must be integer or valid format"); 

 if(!/^\d{4}$/.test(String(year)))
  throw new TypeError("Year must contain exactly 4 digits"); 

if(hasYear < 1960)
 throw new TypeError("Year must be start 1960");

 return Number(hasYear);

}