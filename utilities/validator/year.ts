

export function isYearValidate(year:number):number{
 
 if(!Number.isFinite(year))
  throw new RangeError("Year must be infinite");

 if(!/^\d{4}$/.test(String(year)))
  throw new TypeError("Year must contain exactly 4 digits"); 

if(year < 1960)
 throw new TypeError("Year must be start 1960");

 return Number(year);

}