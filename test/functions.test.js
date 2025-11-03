const {
    capitalize,
    reverseString,
    calculator,
    caesarCipher,
    analyzeArray
} = require('../functions');

test('capitalizes first letter', () => {
  expect(capitalize('hello')).toBe('Hello');
});

test('works with already capitalized', () => {
    expect(capitalize('Hello')).toBe('Hello');
});

test('reverses a string', () => {
    expect(reverseString('hello')).toBe('olleh');
});

test('calculator operations', () => {
  expect(calculator.add(2, 3)).toBe(5);
  expect(calculator.subtract(5, 2)).toBe(3);
  expect(calculator.divide(9, 3)).toBe(3);
  expect(calculator.multiply(4, 5)).toBe(20);
});

test('shifts lowercase letters', () => {
  expect(caesarCipher('xyz', 3)).toBe('abc');
});

test('preserves case', () => {
  expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
});

test('keeps punctuation and spaces', () => {
  expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

test('analyzes an array of numbers', () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});
