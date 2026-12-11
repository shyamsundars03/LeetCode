/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {

    let map = new Map();

    for(let i = 0; i < nums.length; i++){
        map.set(nums[i], i);
    }

    for(let i = 0; i < operations.length; i++){

        let [oldVal, newVal] = operations[i];

        let index = map.get(oldVal);

        nums[index] = newVal;

        map.delete(oldVal);
        map.set(newVal, index);
    }

    return nums;
};