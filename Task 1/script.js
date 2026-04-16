

function most_freq_str_len(arr) {
    if(!arr || arr.length === 0) return [];

    const lengthCount  = {};

    for (let x of arr) {
        const len = x.length;
        lengthCount[len] = (lengthCount[len] || 0) + 1
    }
    
    let maxFreq = 0;
    for( let y in lengthCount) {
        if(lengthCount[y] > maxFreq) {
            maxFreq = lengthCount[y]
        }
    };

    let most_freq_length = [] ;
    for ( let z in lengthCount) {
        if( lengthCount[z] === maxFreq ) {
            most_freq_length.push(Number(z));
        }
    }

    const result = arr.filter(value => most_freq_length.includes(value.length) );

    return result;

};

console.log(most_freq_str_len(['a','ab','abc','cd','def','gh']));
// Test Case
console.log(most_freq_str_len(['a','b','c']));
console.log(most_freq_str_len([]));
console.log(most_freq_str_len(['z','avaa','g','ondjv','qtdn','o']));
