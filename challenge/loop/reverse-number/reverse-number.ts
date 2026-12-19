export function reverseNumber(n: number): number {
  if (typeof n !== "number")
    throw new TypeError("N must be a number");

  if (!Number.isFinite(n))
    throw new TypeError("N must be finite");

  if (!Number.isInteger(n))
    throw new TypeError("N must be an integer");

  if (!Number.isSafeInteger(n))
    throw new RangeError("N is not a safe integer");

  const sign = n < 0 ? -1 : 1;
  n = Math.abs(n);
  let rev = 0;

  while (n > 0) {
    rev = rev * 10 + (n % 10);
    n = Math.floor(n / 10);
  }

  if (!Number.isSafeInteger(rev))
    throw new RangeError("Reversed number is not a safe integer");

  return sign * rev;
}
