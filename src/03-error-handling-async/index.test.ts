// Uncomment the code below and write your tests
import {
  throwError,
  throwCustomError,
  resolveValue,
  MyAwesomeError,
  rejectCustomError,
} from './index';

describe('resolveValue', () => {
  test('should resolve provided value', async () => {
    const testValue = 'test value';
    const result = await resolveValue(testValue);
    expect(result).toBe(testValue);
  });
  test('should resolve number value', async () => {
    const testValue = 42;
    const result = await resolveValue(testValue);
    expect(result).toBe(testValue);
  });
  test('should resolve object value', async () => {
    const testValue = { key: 'value' };
    const result = await resolveValue(testValue);
    expect(result).toEqual(testValue);
  });
  test('should resolve array value', async () => {
    const testValue = [1, 2, 3];
    const result = await resolveValue(testValue);
    expect(result).toEqual(testValue);
  });
  test('should resolve null value', async () => {
    const result = await resolveValue(null);
    expect(result).toBeNull();
  });
  test('should resolve undefined value', async () => {
    const result = await resolveValue(undefined);
    expect(result).toBeUndefined();
  });
});

describe('throwError', () => {
  test('should throw error with provided message', () => {
    const customMessage = 'Custom error message';
    expect(() => {
      throwError(customMessage);
    }).toThrow(customMessage);
  });
  test('should throw error with default message if message is not provided', () => {
    expect(() => {
      throwError();
    }).toThrow('Oops!');
  });
  test('should throw error with empty string message', () => {
    expect(() => {
      throwError('');
    }).toThrow('');
  });
  test('should throw an instance of Error', () => {
    expect(() => {
      throwError();
    }).toThrow(Error);
  });
});

describe('throwCustomError', () => {
  test('should throw custom error', () => {
    expect(() => {
      throwCustomError();
    }).toThrow(MyAwesomeError);
  });
  test('should throw error with correct message', () => {
    expect(() => {
      throwCustomError();
    }).toThrow('This is my awesome custom error!');
  });
  test('should be instance of MyAwesomeError', () => {
    try {
      throwCustomError();
    } catch (error) {
      expect(error).toBeInstanceOf(MyAwesomeError);
      expect(error).toBeInstanceOf(Error);
    }
  });
});

describe('rejectCustomError', () => {
  test('should reject custom error', async () => {
    await expect(rejectCustomError()).rejects.toThrow(MyAwesomeError);
  });
  test('should reject with correct error message', async () => {
    await expect(rejectCustomError()).rejects.toThrow(
      'This is my awesome custom error!',
    );
  });
  test('should reject with MyAwesomeError instance', async () => {
    try {
      await rejectCustomError();
    } catch (error) {
      expect(error).toBeInstanceOf(MyAwesomeError);
      expect(error).toBeInstanceOf(Error);
    }
  });
  test('should properly handle rejection in try-catch block', async () => {
    let caughtError: unknown;
    try {
      await rejectCustomError();
    } catch (error) {
      caughtError = error;
    }
    expect(caughtError).toBeInstanceOf(MyAwesomeError);
    expect((caughtError as Error).message).toBe(
      'This is my awesome custom error!',
    );
  });
});
