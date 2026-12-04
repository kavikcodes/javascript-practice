
import { checkOddEven } from './odd-even.ts';

describe('checkOddEven', () => {
  test('returns EVEN for even numbers', () => {
    expect(checkOddEven(4)).toBe('EVEN');
    expect(checkOddEven(8)).toBe('EVEN');
    expect(checkOddEven(2)).toBe('EVEN');
  });

  test('returns ODD for odd numbers', () => {
    expect(checkOddEven(7)).toBe('ODD');
    expect(checkOddEven(11)).toBe('ODD');
    expect(checkOddEven(9)).toBe('ODD');
  });

  test('rejects non-positive numbers', () => {
    expect(() => checkOddEven(0)).toThrow(RangeError);
    expect(() => checkOddEven(-7)).toThrow(RangeError);
  });

  test('rejects non-integer numbers', () => {
    expect(() => checkOddEven(2.5)).toThrow(TypeError);
    expect(() => checkOddEven(NaN)).toThrow(TypeError);
  });
});
