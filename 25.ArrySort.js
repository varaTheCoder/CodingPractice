//25.	How do you sort and reverse an array without changing the original array?


const originalArray = [5, 3, 8, 1, 2];

const copiedArry = [...originalArray];

copiedArry.sort((a,b) => a-b).reverse();

console.log(copiedArry)
