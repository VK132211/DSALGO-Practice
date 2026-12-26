// Input: nums = [-4,-1,0,3,10]
// Output: [0,1,9,16,100]

function sortedSquares(nums) {
    return nums.map((value, index) => value ** 2).sort((a, b) => a - b)
}

console.log(sortedSquares([-4, -1, 0, 3, 10]))

function sortedSquares2(nums) {
    let n = nums.length
    let result = Array(n)
    let left = 0;
    let right = n - 1;
    for (let i = n - 1; i >= 0; i--) {
        if (nums[left] ** 2 < nums[right] ** 2) {
            result[i] = nums[right] ** 2
            right--;
        } else {
            result[i] = nums[left] ** 2
            left++;
        }

    }
    return result
}
console.log(sortedSquares2([-4, -1, 0, 3, 10]))
