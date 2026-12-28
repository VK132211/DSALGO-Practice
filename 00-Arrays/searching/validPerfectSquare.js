var isPerfectSquare = function (num) {
    if (num < 2) return true
    let l = 1
    let h = Math.floor(num / 2)
    while (l <= h) {
        let mid = l + Math.floor((h - l) / 2)
        if (mid * mid == num) {
            return true
        } else if (mid * mid < num) {
            l = mid + 1
        } else {
            h = mid - 1
        }

    }
    return false

};

console.log(isPerfectSquare(16))
console.log(isPerfectSquare(19))