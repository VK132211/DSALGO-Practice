class MaxHeap {
    constructor() {
        this.arr = [];
    }

    size() {
        return this.arr.length;
    }

    upheapify(idx) {
        while (idx > 0) {
            let pi = Math.floor((idx - 1) / 2);
            if (this.arr[pi] < this.arr[idx]) {
                [this.arr[idx], this.arr[pi]] = [this.arr[pi], this.arr[idx]];
                idx = pi;
            } else {
                break;
            }
        }
    }

    downheapify(idx) {
        while (idx < this.arr.length) {
            let lc = 2 * idx + 1;
            let rc = 2 * idx + 2;
            let maxEl = idx;

            if (lc < this.arr.length && this.arr[maxEl] < this.arr[lc]) {
                maxEl = lc;
            }
            if (rc < this.arr.length && this.arr[maxEl] < this.arr[rc]) {
                maxEl = rc;
            }

            if (idx === maxEl) {
                break;
            } else {
                [this.arr[idx], this.arr[maxEl]] = [this.arr[maxEl], this.arr[idx]];
                idx = maxEl;
            }
        }
    }

    insert(data) {
        this.arr.push(data);
        this.upheapify(this.arr.length - 1);
    }

    remove() {
        if (this.arr.length === 0) return null;
        let maxVal = this.arr[0];
        this.arr[0] = this.arr[this.arr.length - 1];
        this.arr.pop();
        this.downheapify(0);
        return maxVal;
    }
}

function mincostToHireWorkers(quality, wage, k) {
    const n = quality.length;
    const workers = [];

    // 1. Pair each worker's ratio with their quality
    for (let i = 0; i < n; i++) {
        workers.push({
            ratio: wage[i] / quality[i],
            quality: quality[i]
        });
    }

    // 2. Sort workers by ascending wage/quality ratio
    workers.sort((a, b) => a.ratio - b.ratio);

    const maxHeap = new MaxHeap();
    let totalQuality = 0;
    let minCost = Infinity;

    // 3. Greedily test each worker as the highest-ratio driver
    for (let worker of workers) {
        maxHeap.insert(worker.quality);
        totalQuality += worker.quality;

        // If we have more than k workers, drop the one with the largest quality
        if (maxHeap.size() > k) {
            totalQuality -= maxHeap.remove();
        }

        // Once we have k workers, compute cost using current worker's ratio
        if (maxHeap.size() === k) {
            minCost = Math.min(minCost, worker.ratio * totalQuality);
        }
    }

    return minCost;
}

const quality = [10, 20, 5];
const wage = [70, 50, 30];
const k = 2;

console.log(mincostToHireWorkers(quality,wage,2))