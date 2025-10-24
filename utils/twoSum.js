/**
 * Find two numbers in an array that add up to a target value
 * @param {number[]} nums - Array of integers
 * @param {number} target - Target sum
 * @returns {number[]} - Array containing indices of the two numbers, or empty array if no solution
 */
export function twoSum(nums, target) {
  // Input validation
  if (!Array.isArray(nums) || nums.length < 2) {
    return [];
  }
  
  if (typeof target !== 'number' || !isFinite(target)) {
    return [];
  }
  
  const map = new Map();
  
  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    
    // Skip non-numeric values
    if (typeof num !== 'number' || !isFinite(num)) {
      continue;
    }
    
    const complement = target - num;
    
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    
    map.set(num, i);
  }
  
  return [];
}
