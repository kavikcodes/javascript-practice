

export function checkOddEven(num: number): "EVEN" | "ODD" {
  if (typeof num !== "number" || !Number.isInteger(num))
    throw new TypeError("Input should be an integer");

  if (num <= 0)
    throw new RangeError("Input should be greater than 0");

  return num % 2 === 0 ? "EVEN" : "ODD";
}