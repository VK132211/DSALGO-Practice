function smallerOrEqual(A, B) {
    let low = 0
    let high = A.length - 1
    let ans = 0
    while (low <= high) {
        let mid = Math.floor(low + (high - low) / 2)
        if (A[mid] <= B) {
            ans = mid + 1
            low = mid + 1
        } else {
            high = mid - 1
        }
    }
    return ans
}

console.log(smallerOrEqual([1, 3, 4, 4, 6]
    , 4))