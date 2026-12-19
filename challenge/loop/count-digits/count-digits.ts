export function countDigits(n: number): number {

  if (typeof n !== "number")
    throw new TypeError("N must be a number");

  if (!Number.isFinite(n))
    throw new TypeError("N must be finite");

  if (!Number.isInteger(n))
    throw new TypeError("N must be an integer");

  if (!Number.isSafeInteger(n))
    throw new RangeError("N is not a safe integer");

  n = Math.abs(n);
  if (n === 0) return 1;

  let count = 0;
  while (n > 0) {
    count++;
    n = Math.floor(n / 10);
  }
  return count;
}
