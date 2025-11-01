// Find the max productivity of 3 numbers of an array

// Possible cases 
// Productivity of all 3 max numbers
//productivity of two nagitive numbers and 1 max number
const arr = [10, -10, 5, 2];
let max1 = -Infinity;
let max2 = -Infinity;
let max3 = -Infinity;

let min1 = Infinity;
let min2 = Infinity;

function productivity () {
  if(arr.length < 3)
    throw new Error('numbers less than 3')
for (let num of arr) {
if(num > max1) {
    max3 = max2;
    max2 = max1;
    max1 = num;
}else if(num > max2) {
    max2 = max2;
    max2 = num;
}else if (num > max3) {
  max3 = num
}


//Minimum values
if(num < min1) {
  min2 = min1 ;
min1 = num;
} else if(num < min2) {
  min2 = num
}



}
return Math.max(max1*max2*max3 , max1*min1*min2)
}
console.log(productivity());