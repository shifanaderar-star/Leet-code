/**
 * @param {string[]} words
 * @return {string[]}
 */
var findWords = function(words) {

    let row1 = "qwertyuiop";
    let row2 = "asdfghjkl";
    let row3 = "zxcvbnm";

    let result = [];

    for (let word of words) {

        let lowerWord = word.toLowerCase();

        let row;

        if (row1.includes(lowerWord[0])) {
            row = row1;
        }
        else if (row2.includes(lowerWord[0])) {
            row = row2;
        }
        else {
            row = row3;
        }

        let canType = true;

        for (let char of lowerWord) {

            if (!row.includes(char)) {
                canType = false;
                break;
            }
        }

        if (canType) {
            result.push(word);
        }
    }

    return result;
};
