export function sumOfNumber(n:number) {
  const parsed = typeof n === "number" ? n : Number(n);

  if (!Number.isFinite(parsed) || !Number.isInteger(parsed)) {
    throw new TypeError("N must be a valid integer");
  }

  if (parsed < 0) {
    throw new RangeError("N must be non-negative");
  }

  return (parsed * (parsed + 1)) / 2;
}