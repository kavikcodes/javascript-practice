
export function isShoppingDiscount(
  amt: unknown,
  status: unknown
): number {

  const parsedAmt =
    typeof amt === "number" ? amt : Number(amt);

  if (!Number.isFinite(parsedAmt)) {
    throw new TypeError("Amount must be finite");
  }

  if (!Number.isInteger(parsedAmt)) {
    throw new TypeError("Amount must be an integer");
  }

  if (parsedAmt < 0) {
    throw new RangeError("Amount must be non-negative");
  }

  if (typeof status !== "boolean") {
    throw new TypeError("Status must be boolean");
  }

  const discount =
    parsedAmt >= 5000 ? 20 :
    parsedAmt >= 2000 ? 10 :
    parsedAmt >= 1000 ? 5 : 0;

  const purchaseDiscount = (parsedAmt * discount) / 100;

  const memberDiscount = status
    ? (parsedAmt * 5) / 100
    : 0;

  return parsedAmt - purchaseDiscount - memberDiscount;
}
