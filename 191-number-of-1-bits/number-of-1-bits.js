/**
 * @param {number} n
 * @return {number}
 */
var hammingWeight = function(n) {
    let a = n.toString(2);
    let count = 0;

    for (let i = 0; i < a.length; i++) {
        if (a[i] === "1") {
            count++;
        }
    }

    return count;
}

console.log(hammingWeight(11)); 
console.log(hammingWeight(128));
