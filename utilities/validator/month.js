

export function isMonthValidate(month){
 
 const hasMonth = Number(month);   
 
 if(!Number.isFinite(hasMonth))
  throw new RangeError("Month must be finite");
 
 if(hasMonth <= 0 || hasMonth > 12)
  throw new TypeError("Month is invalid");

  return Number(hasMonth);

}