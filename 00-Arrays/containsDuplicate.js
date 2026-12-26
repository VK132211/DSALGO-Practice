function containsDuplicate(nums) {

    let i = 0;
    let j = nums.length - 1;

    while (i < j) {
        if (nums[i] == nums[j]) {
            return true
        }
        i++;
        j--;
    }
    return false

};

console.log(containsDuplicate([1, 2, 3, 1]))
console.log(containsDuplicate([4, 2, 3, 1]))
console.log(containsDuplicate([4, 2, 3, 1, 6, 7, 8, 9, 1]))