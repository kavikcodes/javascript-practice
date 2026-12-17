export function sumOfEven(n: number): number {
  const parsed = typeof n === "number" ? n : Number(n);

  if (!Number.isFinite(parsed) || !Number.isInteger(parsed)) {
    throw new TypeError("N must be a valid integer");
  }

  if (parsed < 0) {
    throw new RangeError("N must be non-negative");
  }
  const half = Math.floor(parsed / 2);

  return half * (half + 1);
}
