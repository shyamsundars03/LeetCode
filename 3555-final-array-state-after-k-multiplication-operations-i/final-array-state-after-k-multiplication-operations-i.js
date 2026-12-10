/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} multiplier
 * @return {number[]}
 */
var getFinalState = function(nums, k, multiplier) {

let c=0

let a = nums
while(c<k){
    let min= Math.min(...a)
for(let i=0;i<nums.length;i++){
    if(a[i]==min){
        a[i] = a[i]*multiplier
        break
    }
}
// console.log(nums)
c++

}


console.log(nums)
return nums

};