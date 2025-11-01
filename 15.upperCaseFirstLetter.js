//15.	How can you uppercase the first character in a string array?

let str = "banana";

const stringArray = ["banana", "apple", "cherry", "date"];

let firstLetter = str.charAt(0).toUpperCase() + str.slice(1);

console.log(firstLetter)


function capitalizeArray (arr) {
   return arr.map((str) => {
       return str.charAt(0).toUpperCase() + str.slice(1);
    })
}

let newArray = capitalizeArray (stringArray);

console.log(newArray);


//array.slice(start, end);