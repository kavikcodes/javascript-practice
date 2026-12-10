
import { isDayValidate } from "../../utilities/validator/days.ts";
import { isMonthValidate } from "../../utilities/validator/month.ts";
import { isYearValidate } from "../../utilities/validator/year.ts";

function isLeapYear(year: number): boolean {
  return (
    year % 400 === 0 ||
    (year % 4 === 0 && year % 100 !== 0)
  );
}

export function validateDate(
  day: unknown,
  month: unknown,
  year: unknown
): boolean {
  const validDay = isDayValidate(day);
  const validMonth = isMonthValidate(month);
  const validYear = isYearValidate(year);

  const daysInMonth: number[] = [
    31, // January
    isLeapYear(validYear) ? 29 : 28, // February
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

  const maxDays = daysInMonth[validMonth - 1] || 0;

  return validDay <= maxDays;
}
