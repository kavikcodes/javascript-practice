import { isYearValidate } from "../../utilities/validator/year"

export function findLeapYear(year){

 const isYear = isYearValidate(year);

 return (isYear % 400 === 0) || (isYear % 4 === 0 && isYear % 100 !== 0)
  ? "LEAP YEAR" : "NOT LEAP YEAR";
}