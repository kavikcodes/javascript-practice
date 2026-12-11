import { signInProduct } from "./sign-in-product"


 test("All positive", () => {
  expect(signInProduct(2, 3, 4)).toBe("Positive");
  expect(signInProduct(1, 1, 1)).toBe("Positive");
 })

 test("One negative in each position", () => {
  expect(signInProduct(-2, 3, 4)).toBe("Negative");
  expect(signInProduct(2, -3, 4)).toBe("Negative");
  expect(signInProduct(2, 3, -4)).toBe("Negative");
 })

 test("Two negatives in each pair", () => {
  expect(signInProduct(-2, -3, 4)).toBe("Positive");
  expect(signInProduct(-2, 3, -4)).toBe("Positive");
  expect(signInProduct(2, -3, -4)).toBe("Positive");
 })

 test("All negative", () => {
  expect(signInProduct(-2, -3, -4)).toBe("Negative");
 })

 test("Zero in each position", () => {
  expect(signInProduct(0, 3, 4)).toBe("Zero");
  expect(signInProduct(2, 0, 4)).toBe("Zero");
  expect(signInProduct(2, 3, 0)).toBe("Zero");
  expect(signInProduct(0, 0, 0)).toBe("Zero");
  expect(signInProduct(0, -3, -4)).toBe("Zero");
  expect(signInProduct(-0, 3, 4)).toBe("Zero");
 })

 test("Decimal numbers", () => {
  expect(signInProduct(0.5, -0.2, 3)).toBe("Negative");
  expect(signInProduct(-1.5, -2.5, 0.1)).toBe("Positive");
 })

 test("Very small and very large numbers (no overflow / underflow)", () => {
  expect(signInProduct(1e-200, 1e-200, 1e-200)).toBe("Positive");
  expect(signInProduct(-1e-200, 1e-200, 1e-200)).toBe("Negative");
  expect(signInProduct(1e200, 1e200, -1e200)).toBe("Negative");
 })

 test("ERROR", () => {
  expect(() => signInProduct('10', 2, 3)).toThrow(TypeError);
  expect(() => signInProduct(1, null, 3)).toThrow(TypeError);
  expect(() => signInProduct(1, 2, undefined)).toThrow(TypeError);
  expect(() => signInProduct(1, 2)).toThrow(TypeError);
  expect(() => signInProduct(NaN, 2, 3)).toThrow(TypeError);
  expect(() => signInProduct(1, Infinity, 3)).toThrow(TypeError);
  expect(() => signInProduct(1, 2, -Infinity)).toThrow(TypeError);
 })
