import { checkOddEven } from './odd-even';

test('even numbers', () => {
  expect(checkOddEven(4)).toBe('EVEN');
  expect(checkOddEven(8)).toBe('EVEN');
  expect(checkOddEven(2)).toBe('EVEN');
});

test(' odd numbers', () => {
 expect(checkOddEven(7)).toBe('ODD');
 expect(checkOddEven(11)).toBe('ODD');
 expect(checkOddEven(9)).toBe('ODD');
})

test('rejects non-integers', () => {
 expect(() => checkOddEven(0)).toThrow(TypeError);
 expect(() => checkOddEven(-7)).toThrow(TypeError);
 expect(() => checkOddEven(2.5)).toThrow(TypeError);
 expect(() => checkOddEven(NaN)).toThrow(TypeError);
});