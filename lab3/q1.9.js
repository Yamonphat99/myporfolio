function sortArray(arr){
    return arr.slice().sort((a, b) => a - b);
}

console.log(sortArray([5, 2, 9, 1])); // [1, 2, 5, 9]
console.log(sortArray([10, 3, 7, 2])); // [2, 3, 7, 10]