/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */

function canEatAllBananasInMidSpeed(piles, h, mid) {
    let totalHoursByKoko = 0
    for (let i = 0; i < piles.length; i++) {
        totalHoursByKoko += Math.ceil(piles[i] / mid)
    }
    return totalHoursByKoko <= h
}
var minEatingSpeed = function (piles, h) {
    let lo = 1
    let hi = Math.max(...piles)
    let ans = 1
    while (lo <= hi) {
        let mid = lo + Math.floor((hi - lo) / 2)
        if (canEatAllBananasInMidSpeed(piles, h, mid)) {
            ans = mid
            hi = mid - 1
        } else {
            lo = mid + 1
        }

    }
    return ans;
};

// Example 1:

// Input: piles = [3,6,7,11], h = 8

// Output: 4

// Explanation:

// At a speed of 4 bananas per hour, Koko takes 1, 2, 2, and 3 hours to finish the respective piles, totaling 8 hours.

// Example 2:

// Input: piles = [30,11,23,4,20], h = 5

// Output: 30

// Explanation:

// Koko must finish each pile in exactly 1 hour, so her minimum eating speed must be 30 bananas per hour.

// Example 3:

// Input: piles = [30,11,23,4,20], h = 6

// Output: 23

// Explanation:

// At a speed of 23 bananas per hour, Koko takes 2 hours for the first pile and 1 hour for each remaining pile, totaling 6 hours.