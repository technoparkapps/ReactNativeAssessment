/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
const TwoSum = function (numbers, target) {
  let left = 0, right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];

    if (sum === target) return [left + 1, right + 1];
    else if (sum < target) left++;
    else right--;
  }

  return [];
};

// Sample Tests
console.log(TwoSum([4, 11, 17, 25], 21));
console.log(TwoSum([0, 1, 2, 2, 3, 5], 4));
console.log(TwoSum([-1, 0], -1));

export default TwoSum;
