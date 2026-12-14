class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        let l = nums.length;
        let s = new Set(nums).size;
        return !(l === s);
    }
}
