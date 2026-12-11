import { DAYS } from "../../utilities/constant/days.constant.ts";

const CHILD_AGE_LIMIT = 12;
const SENIOR_AGE_LIMIT = 60;
const CHILD_RATE = 0.5;
const SENIOR_RATE = 0.7;
const ADULT_RATE = 1.0;
const TUESDAY_DISCOUNT = 50;

function positivePrice(amt: unknown, label: string): number {
  const parsedAmt = typeof amt === "number" ? amt : Number(amt);

  if (amt === null || amt === "" || !Number.isFinite(parsedAmt))
    throw new TypeError(`${label} must be a finite number`);

  if (parsedAmt <= 0)
    throw new RangeError(`${label} must be greater than 0`);

  return parsedAmt;
}

function validAge(age: unknown): number {
  if (typeof age !== "number" || !Number.isFinite(age))
    throw new TypeError("Age must be a finite number");

  if (age < 0)
    throw new RangeError("Age must be non-negative");

  return age;
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function getAgeRate(age: number): number {
  if (age < CHILD_AGE_LIMIT) return CHILD_RATE;
  if (age >= SENIOR_AGE_LIMIT) return SENIOR_RATE;
  return ADULT_RATE;
}

export function ticketPrice(
  amount: unknown,
  day: unknown,
  age: unknown
): number {
  const validPrice = positivePrice(amount, "Price");

  if (typeof day !== "string")
    throw new TypeError("Day must be a string");

  const normalizedDay = capitalize(day.trim());

  if (!DAYS.includes(normalizedDay))
    throw new RangeError("Day must be a valid day name");

  const validatedAge = validAge(age);

  let price = validPrice * getAgeRate(validatedAge);

  if (normalizedDay === "Tuesday") {
    price -= TUESDAY_DISCOUNT;
  }

  return Math.round(Math.max(0, price) * 100) / 100;
}
