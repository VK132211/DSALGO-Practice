/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
var searchMatrix = function (matrix, target) {
    let l = 0;
    let m = matrix.length
    let n = matrix[0].length
    let h = m * n - 1;
    while (l <= h) {
        let mid = l + Math.floor((h - l) / 2)
        let row = Math.floor(mid / n)
        let col = mid % n
        if (matrix[row][col] === target) {
            return true
        } else if (matrix[row][col] < target) {
            l = mid + 1
        } else {
            h = mid - 1
        }
    }
    return false


};

console.log(searchMatrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3))
console.log(searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 13))