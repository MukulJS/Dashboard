import { twoSum } from "../utils/twoSum";

describe('twoSum', () => {
  // Positive test cases
  test('returns correct indices for sum', () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });

  test('returns correct indices for sum with negative numbers', () => {
    expect(twoSum([-3, 4, 3, 90], 0)).toEqual([0, 2]);
  });

  test('returns correct indices for sum with zeros', () => {
    expect(twoSum([0, 4, 3, 0], 0)).toEqual([0, 3]);
  });

  test('returns correct indices for sum with duplicate numbers', () => {
    expect(twoSum([3, 3], 6)).toEqual([0, 1]);
  });

  test('returns correct indices for sum with large numbers', () => {
    expect(twoSum([1000000, 2000000, 3000000], 5000000)).toEqual([1, 2]);
  });

  // Negative test cases
  test('returns empty array when no solution exists', () => {
    expect(twoSum([1, 2, 3], 7)).toEqual([]);
  });

  test('returns empty array for empty input', () => {
    expect(twoSum([], 0)).toEqual([]);
  });

  test('returns empty array for single element', () => {
    expect(twoSum([5], 5)).toEqual([]);
  });

  test('returns empty array for invalid target', () => {
    expect(twoSum([1, 2, 3], NaN)).toEqual([]);
    expect(twoSum([1, 2, 3], Infinity)).toEqual([]);
    expect(twoSum([1, 2, 3], 'invalid')).toEqual([]);
  });

  test('returns empty array for invalid input array', () => {
    expect(twoSum(null, 5)).toEqual([]);
    expect(twoSum(undefined, 5)).toEqual([]);
    expect(twoSum('not an array', 5)).toEqual([]);
  });

  // Edge cases
  test('handles array with non-numeric values', () => {
    expect(twoSum([2, 'invalid', 7, 11], 9)).toEqual([0, 2]);
  });

  test('handles array with mixed valid and invalid numbers', () => {
    expect(twoSum([2, NaN, 7, Infinity], 9)).toEqual([0, 2]);
  });

  test('returns first valid solution when multiple solutions exist', () => {
    const result = twoSum([1, 2, 3, 4, 5], 5);
    expect(result).toEqual([1, 2]); // 2 + 3 = 5 (first solution found)
  });

  test('handles negative target', () => {
    expect(twoSum([-1, -2, -3, -4], -6)).toEqual([1, 3]);
  });

  test('handles very large target', () => {
    expect(twoSum([1, 2], 999999999)).toEqual([]);
  });
});
