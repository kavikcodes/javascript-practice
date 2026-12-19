export function countSum(n: number): number {

  if (typeof n !== "number")
    throw new TypeError("N must be a number");

  if (!Number.isFinite(n))
    throw new TypeError("N must be finite");

  if (!Number.isInteger(n))
    throw new TypeError("N must be an integer");

  if (!Number.isSafeInteger(n))
    throw new RangeError("N is not a safe integer");

  n = Math.abs(n);

  let sum = 0;

  while (n > 0) {
    sum += n % 10;
    n = Math.floor(n / 10);
  }
  return sum;
}
