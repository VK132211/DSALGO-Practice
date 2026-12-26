function f(n) {
    // code here
    let dp = Array(1000005).fill(-1)

    if (n == 0 || n == 1 || n == 2) {
        return n
    }

    if (dp[n] != -1) return dp[n]

    return dp[n] = f(n - 1) + (n - 1) * f(n - 2)
}

console.log(f(3))