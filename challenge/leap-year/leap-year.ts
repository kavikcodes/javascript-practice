import { isYearValidate } from "../../utilities/validator/year.ts"

export function findLeapYear(year:number){

 const isYear:number = isYearValidate(year);

 return (isYear % 400 === 0) || (isYear % 4 === 0 && isYear % 100 !== 0)
  ? "LEAP YEAR" : "NOT LEAP YEAR";
}