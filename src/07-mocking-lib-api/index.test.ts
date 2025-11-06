// Uncomment the code below and write your tests
import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({
  throttle: jest.fn((fn) => fn),
}));

describe('throttledGetDataFromApi', () => {
  let mockCreate: jest.Mock;
  let mockGet: jest.Mock;
  beforeEach(() => {
    mockGet = jest.fn().mockResolvedValue({ data: { id: 1, title: 'test' } });
    mockCreate = jest.fn().mockReturnValue({ get: mockGet });
    (axios.create as jest.Mock) = mockCreate;
  });
  afterEach(() => {
    jest.clearAllMocks();
  });
  test('should create instance with provided base url', async () => {
    await throttledGetDataFromApi('/posts/1');
    expect(mockCreate).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });
  test('should create instance with provided base url', async () => {
    await throttledGetDataFromApi('/posts/1');
    expect(mockCreate).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });
  test('should perform request to correct provided url', async () => {
    await throttledGetDataFromApi('/todos/5');
    expect(mockGet).toHaveBeenCalledWith('/todos/5');
  });

  test('should return response data', async () => {
    const data = await throttledGetDataFromApi('/users/3');
    expect(data).toEqual({ id: 1, title: 'test' });
  });
});
