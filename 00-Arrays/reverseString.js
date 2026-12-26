// Input: s = ["h","e","l","l","o"]
// 0   1   2   3   4
// Output: ["o","l","l","e","h"]
// 4    3  2   1    0

function reverseString(s) {
    let i = 0;
    let j = s.length - 1;
    while (i < j) {
        let temp = s[i];
        s[i] = s[j];
        s[j] = temp;
        i++;
        j--;
    }
    return s
}

console.log(reverseString(["h", "e", "l", "l", "o"]))