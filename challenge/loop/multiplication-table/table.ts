export function table(n: number): string {
  // TS already blocks non-numbers at compile time,
  // but plain-JS callers can still pass anything at runtime.
  if (typeof n !== "number") {
    throw new TypeError("Input must be a number");
  }
  if (!Number.isInteger(n)) {
    throw new RangeError("Input must be an integer");
  }
  if (!Number.isSafeInteger(n * 10)) {
    throw new RangeError("Input is outside the safe range");
  }

  return Array.from({ length: 10 }, (_, i) => `${i + 1} x ${n} = ${(i + 1) * n}`).join("\n");
}
