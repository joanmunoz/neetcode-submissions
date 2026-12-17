class NumArray {
    /**
     * @param {number[]} nums
     */
    prefix = [];
    
    constructor(nums: number[]) {
        let total = 0;

        for (let num of nums) {
            total += num;
            this.prefix.push(total);
        }
    }

    /**
     * @param {number} left
     * @param {number} right
     * @return {number}
     */
    sumRange(left: number, right: number): number {
        const rightValue = this.prefix[right];
        const leftValue = left > 0 ? this.prefix[left-1] : 0;
        return rightValue - leftValue;
    }
}
