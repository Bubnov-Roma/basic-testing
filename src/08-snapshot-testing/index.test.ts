// Uncomment the code below and write your tests
import { generateLinkedList } from './index';

describe('generateLinkedList', () => {
  test('should generate linked list from values 1', () => {
    const values = [1, 2, 3];
    const result = generateLinkedList(values);
    const expected = {
      value: 1,
      next: {
        value: 2,
        next: {
          value: 3,
          next: {
            value: null,
            next: null,
          },
        },
      },
    };
    expect(result).toStrictEqual(expected);
  });

  test('should generate linked list from values 2', () => {
    const values = [1, 2, 3, 4, 5];
    const result = generateLinkedList(values);
    expect(result).toMatchSnapshot();
  });
  test('should generate complex linked list snapshot', () => {
    const values = [
      'first',
      { nested: { object: true } },
      [1, 2, 3],
      null,
      undefined,
      false,
    ];
    const result = generateLinkedList(values);
    expect(result).toMatchSnapshot();
  });
  test('should generate empty linked list snapshot', () => {
    const values: string[] = [];
    const result = generateLinkedList(values);
    expect(result).toMatchSnapshot();
  });
  test('should generate linked list with objects snapshot', () => {
    const values = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
      { id: 3, name: 'Charlie' },
    ];
    const result = generateLinkedList(values);
    expect(result).toMatchSnapshot();
  });
});
