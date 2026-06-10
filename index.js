function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let current = arr[i];
        let j = i - 1;

        
        while (j >= 0 && arr[j] > current) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = current;
    }

    return arr;
}


let numbers = [5, 2, 9, 1, 5, 6];
console.log("Before sorting:", numbers);
console.log("After sorting:", insertionSort(numbers));