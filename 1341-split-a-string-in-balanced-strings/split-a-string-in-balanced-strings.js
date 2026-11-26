/**
 * @param {string} s
 * @return {number}
 */
var balancedStringSplit = function(s) {
    let count = 0;
    let result = 0;

    for (let split of s) {
        if (split === "R") {
            count++;
        } else {
            count--;
        }

        if (count === 0) {
            result++;
        }
    }

    return result;
}

console.log(balancedStringSplit("RLRRLLRLRL"));