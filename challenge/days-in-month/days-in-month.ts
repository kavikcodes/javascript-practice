import { isMonthValidate } from "../../utilities/validator/month.ts";
import { isYearValidate } from "../../utilities/validator/year.ts";

 export function findDaysInMonth(month:number, year:number):number{
  
  const hasMonth = isMonthValidate(month);
  const hasYear  = isYearValidate(year);

  function isLeapYear(year:number){
   return year % 4 === 0 && year % 100 !== 0  || year % 400 === 0 ? true : false  
  }

  switch(hasMonth){
   case 1: case 3: case 5: case 7: case 8: case 10: case 12:
   return 31;
   case 4: case 6: case 9: case 11:
   return 30;
   case 2 : return isLeapYear(hasYear) ? 29 : 28;
   default : return -1;
  }
 }