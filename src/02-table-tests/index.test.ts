// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

const testCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },
  { a: -5, b: 10, action: Action.Add, expected: 5 },
  { a: 2.5, b: 1.5, action: Action.Add, expected: 4 },
  { a: 0, b: 0, action: Action.Add, expected: 0 },
  { a: 5, b: 3, action: Action.Subtract, expected: 2 },
  { a: 10, b: 4, action: Action.Subtract, expected: 6 },
  { a: 3, b: 7, action: Action.Subtract, expected: -4 },
  { a: 0, b: 5, action: Action.Subtract, expected: -5 },
  { a: 3, b: 4, action: Action.Multiply, expected: 12 },
  { a: 2, b: 2, action: Action.Multiply, expected: 4 },
  { a: 5, b: 0, action: Action.Multiply, expected: 0 },
  { a: -3, b: 4, action: Action.Multiply, expected: -12 },
  { a: 10, b: 2, action: Action.Divide, expected: 5 },
  { a: 15, b: 3, action: Action.Divide, expected: 5 },
  { a: 7, b: 2, action: Action.Divide, expected: 3.5 },
  { a: 0, b: 5, action: Action.Divide, expected: 0 },
  { a: 2, b: 3, action: Action.Exponentiate, expected: 8 },
  { a: 5, b: 2, action: Action.Exponentiate, expected: 25 },
  { a: 3, b: 0, action: Action.Exponentiate, expected: 1 },
  { a: 10, b: 1, action: Action.Exponentiate, expected: 10 },
  { a: 5, b: 0, action: Action.Divide, expected: Infinity },
];

const invalidTestCases = [
  { a: 1, b: 2, action: 'invalid', expected: null },
  { a: 1, b: 2, action: '', expected: null },
  { a: 1, b: 2, action: null, expected: null },
  { a: 1, b: 2, action: undefined, expected: null },
  { a: 1, b: 2, action: '%', expected: null },
  { a: '1', b: 2, action: Action.Add, expected: null },
  { a: null, b: 2, action: Action.Add, expected: null },
  { a: undefined, b: 2, action: Action.Add, expected: null },
  { a: {}, b: 2, action: Action.Add, expected: null },
  { a: [], b: 2, action: Action.Add, expected: null },
  { a: 1, b: '2', action: Action.Add, expected: null },
  { a: 1, b: null, action: Action.Add, expected: null },
  { a: 1, b: undefined, action: Action.Add, expected: null },
  { a: 1, b: {}, action: Action.Add, expected: null },
  { a: 1, b: [], action: Action.Add, expected: null },
  { a: '1', b: '2', action: Action.Add, expected: null },
];

describe('simpleCalculator', () => {
  describe('valid operations', () => {
    test.each(testCases)(
      'should calculate $a $action $b = $expected',
      ({ a, b, action, expected }) => {
        const result = simpleCalculator({ a, b, action });
        expect(result).toBe(expected);
      },
    );
  });
  describe('invalid inputs', () => {
    test.each(invalidTestCases)(
      'should return null for invalid input: a=$a (type: ${typeof a}), b=$b (type: ${typeof b}), action=$action',
      ({ a, b, action, expected }) => {
        const result = simpleCalculator({ a, b, action });
        expect(result).toBe(expected);
      },
    );
  });
  describe('special cases', () => {
    test('should handle very large numbers', () => {
      const result = simpleCalculator({
        a: 1000000,
        b: 1000000,
        action: Action.Multiply,
      });
      expect(result).toBe(1000000000000);
    });

    test('should handle decimal exponentiation', () => {
      const result = simpleCalculator({
        a: 4,
        b: 0.5,
        action: Action.Exponentiate,
      });
      expect(result).toBe(2);
    });
    test('should handle negative exponentiation', () => {
      const result = simpleCalculator({
        a: 2,
        b: -1,
        action: Action.Exponentiate,
      });
      expect(result).toBe(0.5);
    });
  });
});
