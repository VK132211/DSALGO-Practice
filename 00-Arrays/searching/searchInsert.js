function searchInsert(nums, target) {
    let low = 0;
    let high = nums.length - 1;
    let ans = 0;
    while (low <= high) {
        let mid = low + Math.floor((high - low) / 2)
        if (nums[mid] === target) {
            return ans = mid;
        } else if (nums[mid] > target) {
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    if (ans == 0) {
        return low
    }
}