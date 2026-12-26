function fibonacci(n) {
    if (n == 0 || n == 1) return n
    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(7))

// Top Down Recursive Approach
function fibonacciDPTD(n) {
    let dp = Array(1000005).fill(-1)
    if (n == 0 || n == 1) return n
    if (dp[n] != -1) return dp[n]
    return dp[n] = fibonacciDPTD(n - 1) + fibonacciDPTD(n - 2)
}

console.log(fibonacciDPTD(7))

// Bottom Up Iterative Approach

function fibonacciDPBU(n) {
    let dp = Array(1000005).fill(-1)
    dp[0] = 0
    dp[1] = 1
    for (let i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2]
    }
    return dp[n]
}

console.log(fibonacciDPBU(7))