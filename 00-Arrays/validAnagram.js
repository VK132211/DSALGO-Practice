function isAnagram(s, t) {
    if (s.length != t.length) return false
    let freqMap = {}
    for (let i = 0; i < s.length; i++) {
        freqMap[s[i]] = (freqMap[s[i]] || 0) + 1

    }
    for (let j = 0; j < t.length; j++) {
        if (freqMap[t[j]] == undefined) { return false; }
        freqMap[t[j]]--;
    }
    return true;
};
console.log(isAnagram( "rat","cat"))
console.log(isAnagram( "anagram","nagaram"))
// Example 2:

// Input: s = "rat", t = "car"

// Output: false


// Example 1:

// Input: s = "anagram", t = "nagaram"

// Output: true