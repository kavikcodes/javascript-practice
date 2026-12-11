import { ticketPrice } from "./movie-ticket-price.ts"


test("ADULT FULL PRICE (12 - 59)", () => {
  expect(ticketPrice(200, "Monday", 12)).toBe(200);
  expect(ticketPrice(200, "Friday", 30)).toBe(200);
  expect(ticketPrice(200, "Sunday", 59)).toBe(200);
});

test("CHILD 50% PRICE (below 12)", () => {
  expect(ticketPrice(200, "Monday", 0)).toBe(100);
  expect(ticketPrice(200, "Saturday", 5)).toBe(100);
  expect(ticketPrice(200, "Sunday", 11)).toBe(100);
});

test("SENIOR 70% PRICE (60 and above)", () => {
  expect(ticketPrice(200, "Monday", 60)).toBe(140);
  expect(ticketPrice(200, "Thursday", 85)).toBe(140);
  expect(ticketPrice(150, "Wednesday", 70)).toBe(105);
});

test("TUESDAY 50 OFF", () => {
  expect(ticketPrice(200, "Tuesday", 30)).toBe(150);
  expect(ticketPrice(200, "Tuesday", 5)).toBe(50);
  expect(ticketPrice(200, "Tuesday", 60)).toBe(90);
});

test("TUESDAY PRICE NEVER BELOW 0", () => {
  expect(ticketPrice(100, "Tuesday", 5)).toBe(0);
  expect(ticketPrice(40, "Tuesday", 30)).toBe(0);
  expect(ticketPrice(50, "Tuesday", 30)).toBe(0);
});

test("DAY IS CASE INSENSITIVE AND TRIMMED", () => {
  expect(ticketPrice(200, "tuesday", 30)).toBe(150);
  expect(ticketPrice(200, "TUESDAY", 30)).toBe(150);
  expect(ticketPrice(200, "  Tuesday  ", 30)).toBe(150);
  expect(ticketPrice(200, "monday", 30)).toBe(200);
});

test("NUMERIC STRING AND DECIMAL PRICE", () => {
  expect(ticketPrice("200", "Monday", 30)).toBe(200);
  expect(ticketPrice("200", "Tuesday", 5)).toBe(50);
  expect(ticketPrice(99.99, "Monday", 30)).toBe(99.99);
  expect(ticketPrice(99.99, "Monday", 65)).toBe(69.99);
});

test("ERROR", () => {
  expect(() => ticketPrice(NaN, "Monday", 30)).toThrow(TypeError);
  expect(() => ticketPrice(Infinity, "Monday", 30)).toThrow(TypeError);
  expect(() => ticketPrice("abc", "Monday", 30)).toThrow(TypeError);
  expect(() => ticketPrice("", "Monday", 30)).toThrow(TypeError);
  expect(() => ticketPrice(null, "Monday", 30)).toThrow(TypeError);
  expect(() => ticketPrice(0, "Monday", 30)).toThrow(RangeError);
  expect(() => ticketPrice(-100, "Monday", 30)).toThrow(RangeError);

  expect(() => ticketPrice(200, 1, 30)).toThrow(TypeError);
  expect(() => ticketPrice(200, undefined, 30)).toThrow(TypeError);
  expect(() => ticketPrice(200, "Funday", 30)).toThrow(RangeError);
  expect(() => ticketPrice(200, "", 30)).toThrow(RangeError);

  expect(() => ticketPrice(200, "Monday", undefined)).toThrow(TypeError);
  expect(() => ticketPrice(200, "Monday", "30")).toThrow(TypeError);
  expect(() => ticketPrice(200, "Monday", NaN)).toThrow(TypeError);
  expect(() => ticketPrice(200, "Monday", -1)).toThrow(RangeError);
});
