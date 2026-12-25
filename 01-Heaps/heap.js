class MaxHeap {
    constructor() {
        this.arr = []
    }
    upheapify(idx) {
        while (idx > 0) {
            let pi = Math.floor((idx - 1) / 2)

            if (this.arr[pi] < this.arr[idx]) {
                let temp = this.arr[idx]
                this.arr[idx] = this.arr[pi]
                this.arr[pi] = temp

                idx = pi
            } else {
                break
            }


        }
    }

    downheapify(idx) {
        while (idx < this.arr.length) {
            let lc = 2 * idx + 1
            let rc = 2 * idx + 2
            let maxEl = idx
            if (lc < this.arr.length && this.arr[maxEl] < this.arr[lc]) {
                maxEl = lc
            }
            if (rc < this.arr.length && this.arr[maxEl] < this.arr[rc]) {
                maxEl = rc
            }

            if (idx == maxEl) {
                break
            } else {
                let temp = this.arr[idx]
                this.arr[idx] = this.arr[maxEl]
                this.arr[maxEl] = temp

                idx = maxEl
            }
        }
    }
    remove() {

        if (this.arr.length == 0) return;

        let temp = this.arr[0];
        this.arr[0] = this.arr[this.arr.length - 1]
        this.arr[this.arr.length - 1] = temp;

        this.arr.pop()
        this.downheapify(0)
        return temp;
    }
    insert(data) {
        this.arr.push(data)
        this.upheapify(this.arr.length - 1)
    }
    display() {
        console.log(this.arr)
    }
}

// let hp = new MaxHeap();
// hp.insert(3);
// hp.insert(2);
// hp.insert(1);
// hp.insert(5);
// hp.insert(6);
// hp.insert(4)

// hp.remove()
// hp.display();

function findKthLargest(nums, k) {
    let hp = new MaxHeap();
    
    // 1. Insert all elements: O(n log n)
    for (let num of nums) {
        hp.insert(num);
    }
    
    // 2. Pop k - 1 largest elements: O(k log n)
    for (let i = 0; i < k - 1; i++) {
        hp.remove();
    }
    
    // 3. The kth removal is your answer
    return hp.remove();
}

console.log(findKthLargest([3, 2, 1, 5, 6, 4], 2)); // Output: 5


// function findKthLargest(nums, k) {
//     let minHeap = new MinHeap();

//     for (let num of nums) {
//         minHeap.insert(num);

//         // Evict the smallest element whenever size exceeds k
//         if (minHeap.size() > k) {
//             minHeap.remove();
//         }
//     }

//     // The root is the smallest of the top k elements = kth largest
//     return minHeap.peek();
// }

// console.log(findKthLargest([3, 2, 1, 5, 6, 4], 2)); // Output: 5

// Dry Run on [3, 2, 1, 5, 6, 4] with k = 2

// 1. Insert 3 \(\rightarrow \) [3]
// 2. Insert 2 \(\rightarrow \) [2, 3]
// 3. Insert 1 \(\rightarrow \) [1, 3, 2] (size 3 > 2 \(\rightarrow \) remove 1) \(\rightarrow \) [2, 3]
// 4. Insert 5 \(\rightarrow \) [2, 3, 5] (size 3 > 2 \(\rightarrow \) remove 2) \(\rightarrow \) [3, 5]
// 5. Insert 6 \(\rightarrow \) [3, 5, 6] (size 3 > 2 \(\rightarrow \) remove 3) \(\rightarrow \) [5, 6]
// 6. Insert 4 \(\rightarrow \) [4, 6, 5] (size 3 > 2 \(\rightarrow \) remove 4) \(\rightarrow \) [5, 6]
// 7. Loop ends \(\rightarrow \) minHeap.peek() returns 5.
