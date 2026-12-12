/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function(nums1, nums2) {
    let s = new Set(nums1);
    let result = [];

    for (let num of nums2) {
        if (s.has(num)) {
            result.push(num);
            s.delete(num);
        }
    }

    return result;
};