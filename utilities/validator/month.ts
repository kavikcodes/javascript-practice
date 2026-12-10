

export function isMonthValidate(month:unknown){
 
  const hasMon = Number(month)

 if(!Number.isFinite(hasMon))
  throw new RangeError("Month must be finite");
 
 if(hasMon <= 0 || hasMon > 12)
  throw new TypeError("Month is invalid");

  return Number(hasMon);

}