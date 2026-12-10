

export function isDayValidate(day:unknown):number{
 
 const hasDay = Number(day);

 if(!Number.isFinite(hasDay))
  throw new RangeError("Day must finite");

 if(!Number.isInteger(hasDay))
  throw new TypeError("Day must be integer");

 if(hasDay < 1 || hasDay > 31)
  throw new TypeError("Days are invalid");

 return hasDay
}