function findMax(arr) {
    if (arr.length === 0) return undefined;

    let max = arr[0]

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > max){
            max = arr[i];
        }
    }
    return max;
}

console.log(findMax([3, 7, 2, 9, 10]));