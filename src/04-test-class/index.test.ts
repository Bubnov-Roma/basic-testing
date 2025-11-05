// Uncomment the code below and write your tests
import {
  getBankAccount,
  BankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
  TransferFailedError,
} from '.';

jest.mock('lodash', () => ({
  random: jest.fn(),
}));

import { random } from 'lodash';

describe('BankAccount', () => {
  const initialBalance = 100;
  let account: BankAccount;
  beforeEach(() => {
    account = getBankAccount(initialBalance);
    jest.clearAllMocks();
  });
  describe('constructor and getBalance', () => {
    test('should create account with initial balance', () => {
      expect(account.getBalance()).toBe(initialBalance);
    });
  });
  describe('withdraw', () => {
    test('should withdraw money', () => {
      account.withdraw(50);
      expect(account.getBalance()).toBe(50);
    });
    test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
      expect(() => account.withdraw(initialBalance + 1)).toThrow(
        InsufficientFundsError,
      );
    });
  });
  describe('transfer', () => {
    let targetAccount: BankAccount;
    beforeEach(() => {
      targetAccount = getBankAccount(50);
    });
    test('should transfer money', () => {
      account.transfer(50, targetAccount);
      expect(account.getBalance()).toBe(50);
      expect(targetAccount.getBalance()).toBe(100);
    });
    test('should throw error when transferring more than balance', () => {
      expect(() => account.transfer(initialBalance + 1, targetAccount)).toThrow(
        InsufficientFundsError,
      );
    });
    test('should throw error when transferring to the same account', () => {
      expect(() => account.transfer(50, account)).toThrow(TransferFailedError);
    });
  });
  describe('deposit', () => {
    test('should deposit money', () => {
      account.deposit(50);
      expect(account.getBalance()).toBe(150);
    });
  });
  describe('fetchBalance', () => {
    test('fetchBalance should return number in case if request did not failed', async () => {
      (random as jest.Mock).mockReturnValueOnce(42).mockReturnValueOnce(1);
      const balance = await account.fetchBalance();
      expect(balance).toBe(42);
      expect(random).toHaveBeenCalledTimes(2);
    });
  });
  describe('synchronizeBalance', () => {
    let fetchBalanceSpy: jest.SpyInstance;
    beforeEach(() => {
      fetchBalanceSpy = jest.spyOn(account, 'fetchBalance');
    });

    afterEach(() => {
      fetchBalanceSpy.mockRestore();
    });
    test('should set new balance if fetchBalance returned number', async () => {
      fetchBalanceSpy.mockResolvedValue(75);
      await account.synchronizeBalance();
      expect(account.getBalance()).toBe(75);
    });
    test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
      fetchBalanceSpy.mockResolvedValue(null);
      await expect(account.synchronizeBalance()).rejects.toThrow(
        SynchronizationFailedError,
      );
    });
  });
});
