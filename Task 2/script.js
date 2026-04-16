function sum_of_top_two_int(arr) {
    if( !arr || arr.length < 2) return null;

    const newArr = [...arr];
    const len = newArr.length;

    for( let i = 0; i < len; i++) {
        for (let j = 0; j < len - 1 - i; j++ ) {
            if(newArr[j] > newArr[j + 1]) {
                [newArr[j] , newArr[j + 1]] = [newArr[j + 1] , newArr[j]];
            }
        }
    }

    return newArr[len - 1] + newArr[len - 2]

}

console.log(sum_of_top_two_int([1, 4, 2, 3, 5]));
console.log(sum_of_top_two_int([-5, -2, -10, -1]));
console.log(sum_of_top_two_int([5, 8, 6, 5, 5, 2]));
console.log(sum_of_top_two_int([]));
console.log(sum_of_top_two_int([7]));
