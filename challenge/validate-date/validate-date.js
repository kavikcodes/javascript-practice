import { isDayValidate } from "../../utilities/validator/days";
import { isMonthValidate } from "../../utilities/validator/month";
import { isYearValidate } from "../../utilities/validator/year";

function isLeapYear(year){
 return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0) ? true : false  
}

 export function validateDate(day, month, year){
  
  const hasDay = isDayValidate(day);
  const hasMon = isMonthValidate(month);
  const hasYer = isYearValidate(year);


 const daysInMonth = [
    31, // January
    isLeapYear(hasYer) ? 29 : 28, // February
    31, // March
    30, // April
    31, // May
    30, // June
    31, // July
    31, // August
    30, // September
    31, // October
    30, // November
    31, // December
  ];

   const maxDays = daysInMonth[hasMon - 1] ;

   return hasDay <= maxDays
   
 }