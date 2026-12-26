function twoSum(nums, target) {
    let seen = {}
    for (let i = 0; i < nums.length; i++) {
        const pair = target - nums[i]
        if (seen[pair] !== undefined) { return [seen[pair], i] }
        seen[nums[i]] = i
    }
};

// Input: nums = [2,7,11,15], target = 9

// Output: [0,1]

/* 

2 0


*/

console.log(twoSum([2, 7, 11, 15], 9))

function twoSum2(nums, target) {
    const n = nums.length
    for (let i = 0; i <= n - 2; i++) {
        for (let j = i + 1; j < n; j++) {
            if (nums[i] + nums[j] == target) {
                return [i, j]
            }
        }
    }
}

console.log(twoSum2([2, 7, 11, 15], 9))