//  Two Sum II - Input Array Is Sorted
// Input: numbers = [2,3,4], target = 6
// Output: [1,3]
//You are given a 1-indexed array
function twoSum(nums, target) {

    i = 0;
    j = nums.length - 1;

    while (i < j) {
        if (nums[i] + nums[j] == target) {
            return [i + 1, j + 1]
        } else if (nums[i] + nums[j] > target) {
            j--;
        } else {
            i++;
        }
    }
}

console.log(twoSum([2, 7, 11, 15], 9))
