

export function checkOddEven(num) {
  if (Number(num) <= 0)
    throw new TypeError("Input should be greater than 0");

  if (!Number.isInteger(Number(num)))
    throw new TypeError("Input should be an integer");

  return Number(num) % 2 === 0 ? "EVEN" : "ODD";
}