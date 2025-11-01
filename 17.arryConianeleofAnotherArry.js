//	17.How to check if an array contains any element of another array?


const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 6, 9];


const isContain = array1.some((ele) => array2.includes(ele))

console.log(isContain)


