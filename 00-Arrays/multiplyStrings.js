var multiply = function (num1, num2) {
    const m = num1.length
    const n = num2.length
    let pos = Array(m + n).fill(0)
    for (let i = m - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {

            const sum = (num1[i] - '0') * (num2[j] - '0') + pos[i + j + 1];

            pos[i + j + 1] = sum % 10
            pos[i + j] += Math.floor(sum / 10)
        }
    }
    while (pos[0] === 0 && pos.length > 1) pos.shift();
    return pos.join('');
};

console.log(multiply("123", "456"))