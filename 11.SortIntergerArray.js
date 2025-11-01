//11.	How to find unique values from an Array in sorted order?

const numbers = [5, 3, 8, 1, 2, 5, 3, 8, 1, 2, 7, 9, 4, 6];

const strings = ["banana", "Apple", "cherry", "date", "banana", "apple", "Cherry"];

const b = []



function SortedArray(arr) {

    const uniqueSet = new Set(arr);

    const uniqueArray = Array.from(uniqueSet);
    if (typeof arr[0] == "number") {
        return uniqueArray.sort((a, b) => a - b);
    }
    if (typeof arr[0] == "string") {
        return uniqueArray.sort((a, b) => a.localeCompare(b))
    }
}

const sortedArry_num = SortedArray(numbers)
const sortedArry_str = SortedArray(strings)

console.log(sortedArry_num);
console.log(sortedArry_str);





